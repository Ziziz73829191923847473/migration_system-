import os
import re
import time
import requests
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
LAW_FILE = os.path.join(BASE_DIR, "migration_law_tj.txt")

GROQ_API_KEY = os.environ.get("GROQ_API_KEY", os.environ.get("AI_API_KEY", "")).strip()
GROQ_BASE_URL = os.environ.get("GROQ_BASE_URL", "https://api.groq.com/openai/v1").rstrip("/")
GROQ_MODEL = os.environ.get("GROQ_MODEL", "openai/gpt-oss-20b").strip()

DISCLAIMER = "Примечание: данное заключение не является официальным юридическим заключением, а носит исключительно информационно-помогающий характер."

FALLBACK_CHUNKS = [
    "Статья 1. Основные понятия. Миграция — безвозвратное, временное, а также сезонное перемещение физических лиц в пределах Республики Таджикистан, из Республики Таджикистан в другие государства и из других государств в Республику Таджикистан.",
    "Статья 3. Законодательство Республики Таджикистан о миграции основывается на Конституции Республики Таджикистан и состоит из настоящего Закона, других нормативных правовых актов Республики Таджикистан, а также международных правовых актов, признанных Таджикистаном.",
    "Статья 9. Квота иммиграции. Предельная норма иммиграции иностранных граждан и лиц без гражданства в Республику Таджикистан устанавливается ежегодно Правительством Республики Таджикистан с учётом социально-экономического положения и возможностей рынка труда.",
    "Трудовая миграция граждан Республики Таджикистан за границу осуществляется на основании трудовых договоров (контрактов), заключаемых с работодателями, а также в рамках межгосударственных соглашений при содействии уполномоченного государственного органа.",
    "Репатрианты и вынужденные переселенцы имеют право на государственную поддержку, содействие в регистрации по месту жительства, трудоустройстве и получении социальной помощи в порядке, установленном законодательством Республики Таджикистан."
]

STOP_WORDS = {
    "что", "как", "где", "когда", "какой", "какие", "какая", "для", "при",
    "про", "или", "это", "закон", "законе", "статья", "статье", "таджикистана", "рт",
    "посоветуй", "совет", "вывод", "можно", "нужно"
}

TRUSTED_SOURCES = [
    {
        "keywords": ["россия", "россию", "рф", "работ", "трудов", "патент", "выезд", "границ", "договор"],
        "title": "Министерство труда, миграции и занятости населения РТ (трудовая миграция)",
        "url": "https://mehnat.tj/"
    },
    {
        "keywords": ["россия", "россию", "рф", "патент", "регистрац", "миграционн", "карт", "мвд"],
        "title": "ГУВМ МВД России — памятка для трудовых мигрантов",
        "url": "https://мвд.рф/dejatelnost/emissiya"
    },
    {
        "keywords": ["закон", "миграц", "статья", "право", "положен", "кодекс", "адлия", "квот", "переселен", "репатриант"],
        "title": "Национальный центр законодательства при Президенте РТ (Закон РТ «О миграции»)",
        "url": "http://ncz.tj/"
    }
]


def load_law_chunks():
    if os.path.exists(LAW_FILE):
        with open(LAW_FILE, "r", encoding="utf-8") as f:
            raw = f.read().strip()
        chunks = [block.strip() for block in re.split(r"\n\s*\n", raw) if len(block.strip()) >= 25]
        if chunks:
            return chunks, "file"
    return FALLBACK_CHUNKS, "builtin"


def stem_word(word):
    clean = re.sub(r"[^а-яёa-z0-9]", "", word.lower())
    if len(clean) > 6:
        return clean[:-2]
    if len(clean) > 4:
        return clean[:-1]
    return clean


def search_law_chunks(question, chunks, top_k=4):
    raw_words = re.findall(r"[а-яёa-z0-9]+", question.lower())
    stems = [stem_word(w) for w in raw_words if w not in STOP_WORDS and len(w) > 2]
    article_nums = re.findall(r"\b\d+\b", question)

    scored = []
    for idx, chunk in enumerate(chunks):
        text_low = chunk.lower()
        score = 0

        for num in article_nums:
            if re.search(rf"статья\s+{num}\b", text_low):
                score += 10
            elif num in text_low:
                score += 2

        for st in stems:
            if st and st in text_low:
                score += 3 + text_low.count(st)

        if score > 0:
            scored.append((score, idx, chunk))

    scored.sort(key=lambda x: (-x[0], x[1]))
    return [item[2] for item in scored[:top_k]]


def find_trusted_links(question):
    q_low = question.lower()
    matched = []
    for item in TRUSTED_SOURCES:
        if any(kw in q_low for kw in item["keywords"]):
            matched.append(item)
    return matched[:2]


def clean_ai_output(text):
    cleaned = re.sub(r"</?Краткий вывод>", "", text, flags=re.IGNORECASE)
    cleaned = cleaned.replace("**", "").replace("> ", "")
    cleaned = re.sub(r"\n?Ссылка:\s*(?:\(?не предоставлена\)?|отсутствует[^\n]*)\n?", "\n", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"\n{3,}", "\n\n", cleaned).strip()

    if "Источник:" in cleaned and "не определена" not in cleaned and "Примечание:" not in cleaned:
        cleaned = f"{cleaned}\n{DISCLAIMER}"
    return cleaned


def ask_groq_legal_advisor(question, context_chunks):
    if not GROQ_API_KEY:
        return None

    law_context = "\n\n---\n\n".join(context_chunks) if context_chunks else "Прямых фрагментов из файла закона не найдено."
    links = find_trusted_links(question)
    links_context = (
        "\n".join(f"- {l['title']}: {l['url']}" for l in links)
        if links else "Подходящих внешних ссылок нет."
    )

    system_prompt = (
        "Ты онлайн-помощник по миграционным вопросам Республики Таджикистан.\n"
        "Пиши простым чистым текстом БЕЗ Markdown-символов (не используй **, >, #) и БЕЗ угловых скобок <...>.\n\n"
        "Правила ответа:\n"
        "1. На обычное приветствие, благодарность или бытовой вопрос ответь вежливо в 1–2 предложения без строк Источник и Примечание.\n"
        "2. На вопрос по Закону РТ «О миграции» дай краткий точный вывод (2–5 предложений или компактный список, если в статье перечислены виды/пункты). Опирайся только на переданные фрагменты закона.\n"
        "3. Короткий чеклист документов (3–5 пунктов) давай ТОЛЬКО если пользователь спрашивает про выезд, въезд или оформление документов для трудовой миграции/поездки. На вопросы про справки для суда, гражданство или другие услуги вне закона РТ отвечай коротко в 2–3 предложения без списка документов.\n"
        "4. Не придумывай URL-адреса. Используй ТОЛЬКО ссылки из блока ПРОВЕРЕННЫЕ ОФИЦИАЛЬНЫЕ ИСТОЧНИКИ. Если подходящей ссылки нет, вообще не пиши строку Ссылка.\n\n"
        "Формат правового ответа:\n"
        "Краткий вывод:\n"
        "Текст вывода по вопросу.\n\n"
        "Источник: номер и название статьи Закона РТ «О миграции» (если применима)\n"
        "Ссылка: URL из проверенных источников (только если он передан)\n"
        f"{DISCLAIMER}"
    )

    user_prompt = (
        f"ФРАГМЕНТЫ ЗАКОНА РТ «О МИГРАЦИИ»:\n{law_context}\n\n"
        f"ПРОВЕРЕННЫЕ ОФИЦИАЛЬНЫЕ ИСТОЧНИКИ:\n{links_context}\n\n"
        f"ВОПРОС ПОЛЬЗОВАТЕЛЯ:\n{question}"
    )

    payload = {
        "model": GROQ_MODEL,
        "temperature": 0.15,
        "max_tokens": 900,
        "reasoning_effort": "low",
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt}
        ]
    }
    headers = {
        "Authorization": f"Bearer {GROQ_API_KEY}",
        "Content-Type": "application/json"
    }

    last_exc = None
    for attempt in range(2):
        try:
            response = requests.post(
                f"{GROQ_BASE_URL}/chat/completions",
                headers=headers,
                json=payload,
                timeout=45
            )
            if response.status_code == 429 and attempt == 0:
                time.sleep(2.0)
                continue
            response.raise_for_status()
            data = response.json()
            choices = data.get("choices") or []
            if not choices:
                return None

            msg = choices[0].get("message") or {}
            content = (msg.get("content") or "").strip()
            if not content:
                content = (msg.get("reasoning") or msg.get("reasoning_content") or "").strip()
            return clean_ai_output(content) if content else None
        except Exception as exc:
            last_exc = exc
            if attempt == 0 and "429" in str(exc):
                time.sleep(2.0)
                continue
            raise last_exc

    return None


def build_fallback_answer(context_chunks, api_key_present=False, error_reason=None):
    first_chunk = context_chunks[0] if context_chunks else ""
    article_match = re.search(r"(Статья\s+\d+\.?\s*[^\n\.]+)", first_chunk, flags=re.IGNORECASE)
    source_label = article_match.group(1).strip() if article_match else "положение по фрагментам закона не определено"

    if not context_chunks:
        summary = "По переданным фрагментам закона точный вывод сделать не удалось, уточните вопрос или номер статьи."
    elif error_reason:
        summary = "Сервис ИИ временно перегружен запросами, попробуйте повторить вопрос через пару секунд."
    elif not api_key_present:
        summary = "Найдены релевантные положения по вашему запросу (ключ ИИ не задан)."
    else:
        summary = "Найдены релевантные положения по вашему запросу, но развёрнутый вывод ИИ не получен."

    return (
        f"{summary}\n\n"
        f"Источник: {source_label}\n"
        f"{DISCLAIMER}"
    )


@app.get("/api/py/health")
def health():
    chunks, source_mode = load_law_chunks()
    return jsonify({
        "success": True,
        "status": "ok",
        "chunks_loaded": len(chunks),
        "source_mode": source_mode,
        "groq_configured": bool(GROQ_API_KEY),
        "model": GROQ_MODEL
    })


@app.post("/api/py/law-ask")
def law_ask():
    data = request.get_json(silent=True) or {}
    question = (data.get("question") or "").strip()

    if not question:
        return jsonify({
            "success": False,
            "error": "Введите вопрос или опишите ситуацию по Закону РТ «О миграции»."
        }), 400

    chunks, source_mode = load_law_chunks()
    matches = search_law_chunks(question, chunks, top_k=4)

    ai_text = None
    ai_used = False
    error_note = None

    if GROQ_API_KEY:
        try:
            ai_text = ask_groq_legal_advisor(question, matches)
            if ai_text:
                ai_used = True
        except Exception as exc:
            error_note = str(exc)
            print("Ошибка обращения к Groq:", exc)

    final_answer = ai_text if ai_used else build_fallback_answer(
        matches,
        api_key_present=bool(GROQ_API_KEY),
        error_reason=error_note
    )

    return jsonify({
        "success": True,
        "source_mode": source_mode,
        "ai_used": ai_used,
        "model": GROQ_MODEL,
        "fallback_reason": error_note,
        "answer": final_answer
    })


if __name__ == "__main__":
    print(f"Сервис ИИ-консультанта запущен на http://127.0.0.1:5050 (модель: {GROQ_MODEL})")
    app.run(host="127.0.0.1", port=5050, debug=False)