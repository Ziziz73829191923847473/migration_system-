 // 1. Табло миграционной графики
    const B_YEARS = [2021, 2022, 2023, 2024, 2025];
    const B_REGIONS = ["Согдийская обл.", "Хатлонская обл.", "г. Душанбе", "РРП", "ГБАО"];
    const B_FLOWS = ["Трудовая", "Внутренняя", "Возвратная"];
    const B_SCALE = {
        "Согдийская обл.": 1.3,
        "Хатлонская обл.": 1.35,
        "г. Душанбе": 0.9,
        "РРП": 0.8,
        "ГБАО": 0.3
    };

    let boardDataset = [];
    let chartMode = "bar";

    function seedBoardData() {
        boardDataset = [];
        B_YEARS.forEach((year, i) => {
            B_REGIONS.forEach(region => {
                B_FLOWS.forEach(flow => {
                    const base = flow === "Трудовая" ? 50000 : flow === "Возвратная" ? 22000 : 12000;
                    const factor = (0.85 + i * 0.05) * B_SCALE[region] * (0.8 + Math.random() * 0.4);
                    boardDataset.push({
                        year,
                        region,
                        flow,
                        value: Math.round(base * factor)
                    });
                });
            });
        });
        updateBoard();
    }

    function toggleChartType() {
        chartMode = chartMode === "bar" ? "line" : "bar";
        document.getElementById("chartTypeBtn").textContent =
            chartMode === "bar" ? "График: Столбцы" : "График: Линия";
        updateBoard();
    }

    function drawBoardChart(labels, values) {
        const canvas = document.getElementById("boardCanvas");
        const ctx = canvas.getContext("2d");
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        const left = 65, right = 24, top = 20, bottom = 42;
        const plotW = w - left - right;
        const plotH = h - top - bottom;
        const maxV = Math.max(...values, 1);

        const isDark = document.body.classList.contains("dark-theme");
        ctx.fillStyle = isDark ? "#121B19" : "#FFFFFF";
        ctx.fillRect(0, 0, w, h);

        // цвета осей/текста тоже под тему
        const axisColor = isDark ? "rgba(148,179,168,0.25)" : "#e5e7eb";
        const labelColor = isDark ? "#9AA9A3" : "#6b7280";
        const textColor = isDark ? "#E7ECEA" : "#1f2937";

        ctx.strokeStyle = axisColor;   // вместо "#e5e7eb"
        ctx.fillStyle = labelColor;    // вместо "#6b7280"
        ctx.fillStyle = textColor;     // вместо "#1f2937"

        ctx.font = "12px Arial";
        ctx.textAlign = "left";
        for (let g = 0; g <= 5; g++) {
            const y = top + plotH - (plotH / 5) * g;
            const val = Math.round((maxV / 5) * g);
            ctx.strokeStyle = "#e5e7eb";
            ctx.beginPath();
            ctx.moveTo(left, y);
            ctx.lineTo(w - right, y);
            ctx.stroke();

            ctx.fillStyle = "#6b7280";
            ctx.fillText(val.toLocaleString("ru-RU"), 6, y + 4);
        }

        if (!labels.length) return;
        const step = plotW / labels.length;
        ctx.textAlign = "center";

        if (chartMode === "bar") {
            const barW = Math.min(72, step * 0.55);
            labels.forEach((lbl, idx) => {
                const bh = (values[idx] / maxV) * plotH;
                const x = left + idx * step + (step - barW) / 2;
                const y = top + plotH - bh;
                ctx.fillStyle = "#1f6f54";
                ctx.fillRect(x, y, barW, bh);

                ctx.fillStyle = "#1f2937";
                ctx.fillText(lbl, x + barW / 2, h - 14);
            });
        } else {
            ctx.strokeStyle = "#c84b31";
            ctx.lineWidth = 3;
            ctx.beginPath();
            const pts = labels.map((lbl, idx) => {
                const x = left + idx * step + step / 2;
                const y = top + plotH - (values[idx] / maxV) * plotH;
                if (idx === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
                return { x, y, lbl };
            });
            ctx.stroke();
            ctx.lineWidth = 1;

            pts.forEach(pt => {
                ctx.fillStyle = "#c84b31";
                ctx.beginPath();
                ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = "#1f2937";
                ctx.fillText(pt.lbl, pt.x, h - 14);
            });
        }
        ctx.textAlign = "left";
    }

    function updateBoard() {
        const yVal = document.getElementById("boardYear").value;
        const rVal = document.getElementById("boardRegion").value;
        const fVal = document.getElementById("boardFlow").value;

        const rows = boardDataset.filter(d =>
            (yVal === "all" || d.year === Number(yVal)) &&
            (rVal === "all" || d.region === rVal) &&
            (fVal === "all" || d.flow === fVal)
        );

        const sum = rows.reduce((a, b) => a + b.value, 0);
        const avg = rows.length ? Math.round(sum / rows.length) : 0;

        const regMap = {};
        B_REGIONS.forEach(r => (regMap[r] = 0));
        rows.forEach(d => { regMap[d.region] += d.value; });

        let bestReg = "—";
        let bestNum = 0;
        Object.entries(regMap).forEach(([r, val]) => {
            if (val > bestNum) { bestNum = val; bestReg = r; }
        });

        document.getElementById("boardSum").textContent = sum.toLocaleString("ru-RU");
        document.getElementById("boardAvg").textContent = avg.toLocaleString("ru-RU");
        document.getElementById("boardMaxReg").textContent = bestNum > 0 ? `${bestReg} (${bestNum.toLocaleString("ru-RU")})` : "—";

        if (yVal === "all") {
            const yearMap = {};
            B_YEARS.forEach(yr => (yearMap[yr] = 0));
            rows.forEach(d => { yearMap[d.year] += d.value; });
            document.getElementById("boardChartTitle").textContent = "Динамика сгенерированных показателей по годам";
            drawBoardChart(B_YEARS.map(String), B_YEARS.map(yr => yearMap[yr]));
        } else {
            document.getElementById("boardChartTitle").textContent = `Распределение по регионам за ${yVal} год`;
            drawBoardChart(B_REGIONS, B_REGIONS.map(r => regMap[r]));
        }

        document.getElementById("boardRows").innerHTML = rows.slice(0, 20).map(d => {
            const share = sum > 0 ? ((d.value / sum) * 100).toFixed(1) : "0.0";
            return `
                <tr>
                    <td style="padding:8px;border-bottom:1px solid #f1f5f9;">${d.year}</td>
                    <td style="padding:8px;border-bottom:1px solid #f1f5f9;">${d.region}</td>
                    <td style="padding:8px;border-bottom:1px solid #f1f5f9;">${d.flow}</td>
                    <td style="padding:8px;border-bottom:1px solid #f1f5f9;"><b>${d.value.toLocaleString("ru-RU")}</b></td>
                    <td style="padding:8px;border-bottom:1px solid #f1f5f9;">${share}%</td>
                </tr>
            `;
        }).join("");
    }

    // 2. Поиск по тезисам нормативной базы
    const LAW_NOTES = [
        "Официальная статистика и отчёты публикуются Агентством по статистике при Президенте РТ (stat.tj), Миграционной службой (migration.tj) и МТМЗН РТ (mehnat.tj).",
        "Демонстрационные и сгенерированные данные в табло используются для проверки фильтров, графиков и динамики без подмены официальных публикаций.",
        "Система не предназначена для хранения закрытых персональных данных граждан и не заменяет государственные информационные системы и реестры.",
        "При анализе трудовой миграции учитываются направления потоков, межгосударственное взаимодействие, квоты и правовые нормы регулирования."
    ];

    const FALLBACK_SOURCES = [
        {
            title: "Агентство по статистике при Президенте РТ",
            purpose: "Демографические и социально-экономические показатели, публикации и открытые данные",
            updated_at: "25.12.2025",
            url: "https://www.stat.tj/ru/"
        },
        {
            title: "Миграционная служба МТМЗН РТ",
            purpose: "Миграционная политика, руководства, новости и нормативно-правовые акты",
            updated_at: "25.12.2025",
            url: "https://migration.tj/ru/home-1/"
        },
        {
            title: "МТМЗН РТ — «Трудовая миграция»",
            purpose: "Данные по трудовой миграции, квотам, межгосударственным соглашениям и стратегиям",
            updated_at: "25.12.2025",
            url: "https://mehnat.tj/ru/activity/workmigration"
        }
    ];

    function normalizeWord(word) {
        const clean = word.toLowerCase().replace(/[^а-яёa-z0-9]/g, "");
        if (clean.length > 6) return clean.slice(0, -2);
        if (clean.length > 4) return clean.slice(0, -1);
        return clean;
    }

    function escapeRegExp(str) {
        return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    function highlightMatches(text, stems) {
        if (!stems.length) return text;
        let result = text;
        stems.forEach(stem => {
            if (!stem) return;
            const re = new RegExp(`([а-яёa-z0-9]*${escapeRegExp(stem)}[а-яёa-z0-9]*)`, "gi");
            result = result.replace(re, '<mark style="background:#fef08a;padding:0 2px;border-radius:3px;">$1</mark>');
        });
        return result;
    }

    function filterLawNotes() {
        const inputEl = document.getElementById("lawSearchInput");
        const listEl = document.getElementById("lawNotesList");
        const countEl = document.getElementById("lawSearchCount");
        if (!inputEl || !listEl) return;

        const raw = inputEl.value.trim();
        const words = raw.split(/\s+/).filter(Boolean);
        const stems = words.map(normalizeWord).filter(Boolean);

        const matches = LAW_NOTES.filter(item => {
            const lowerItem = item.toLowerCase();
            return stems.every(stem => lowerItem.includes(stem));
        });

        if (countEl) {
            countEl.textContent = `Найдено: ${matches.length}`;
        }

        if (!matches.length) {
            listEl.innerHTML = "<li>По заданному запросу совпадений в справочнике не найдено — уточните ключевое слово.</li>";
            return;
        }

        listEl.innerHTML = matches
            .map(note => `<li style="margin-bottom:6px;">${highlightMatches(note, stems)}</li>`)
            .join("");
    }

    function setLawQuery(text) {
        const inputEl = document.getElementById("lawSearchInput");
        if (!inputEl) return;
        inputEl.value = text;
        filterLawNotes();
        inputEl.focus();
    }

    function clearLawSearch() {
        const inputEl = document.getElementById("lawSearchInput");
        if (!inputEl) return;
        inputEl.value = "";
        filterLawNotes();
    }

    // 3. Загрузка реестра источников (Python API -> сервер -> фолбэк)
    const PY_API_BASE = "";

    function renderSourcesTable(sources) {
        const tbody = document.getElementById("pySourcesBody");
        if (!tbody) return;
        tbody.innerHTML = (sources || []).map(s => `
            <tr>
                <td style="padding:10px;border-bottom:1px solid #f1f5f9;"><b>${s.title}</b></td>
                <td style="padding:10px;border-bottom:1px solid #f1f5f9;">${s.purpose}</td>
                <td style="padding:10px;border-bottom:1px solid #f1f5f9;">${s.updated_at || "—"}</td>
                <td style="padding:10px;border-bottom:1px solid #f1f5f9;"><a href="${s.url}" target="_blank" rel="noopener">Открыть</a></td>
            </tr>
        `).join("");
    }

    async function loadPySources() {
        const statusEl = document.getElementById("pySourcesStatus");
        try {
            const res = await fetch(`${PY_API_BASE}/api/py/sources`);
            const data = await res.json();
            if (!res.ok || !data.success) throw new Error(data.error || "Ошибка ответа Python API");

            if (statusEl) statusEl.textContent = `Режим: ${data.data_mode}`;
            renderSourcesTable(data.sources);
            return;
        } catch (e) {
            // Пробуем резервный маршрут сервера
        }

        try {
            const res = await fetch(`${PY_API_BASE}/api/sources`);
            if (!res.ok) throw new Error("no api");
            const data = await res.json();
            renderSourcesTable(Array.isArray(data) ? data : data.sources);
            if (statusEl) statusEl.textContent = "Источники загружены с сервера.";
        } catch {
            renderSourcesTable(FALLBACK_SOURCES);
            if (statusEl) {
                statusEl.textContent = "Показан встроенный реестр источников (для живого ответа Python запустите python law_assistant.py).";
            }
        }
    }

    // 4. Автоматическое включение таджикского языка и режима регистрации РТ
    function setLanguage(lang) {
        const chosen = ["tj", "ru", "en"].includes(lang) ? lang : "tj";
        localStorage.setItem("site_lang", chosen);
        document.documentElement.lang = chosen === "tj" ? "tg" : chosen;

        document.querySelectorAll(".lang-switch[data-lang]").forEach(btn => {
            btn.classList.toggle("active", btn.dataset.lang === chosen);
        });

        if (window.translations && window.translations[chosen]) {
            document.querySelectorAll("[data-lang-key]").forEach(el => {
                const key = el.getAttribute("data-lang-key");
                const val = window.translations[chosen][key];
                if (val !== undefined) {
                    if (key === "hist_text") el.innerHTML = val;
                    else el.textContent = val;
                }
            });
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        setLanguage("tj");
        seedBoardData();
        filterLawNotes();
        loadPySources();
    });
