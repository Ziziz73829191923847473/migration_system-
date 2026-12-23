function goToStep2() {
    const fullName = document.getElementById("fullName")?.value.trim();
    const birthDate = document.getElementById("birthDate")?.value;
    const inn = document.getElementById("inn")?.value.trim();
    const phone = document.getElementById("phone")?.value.trim();
    const email = document.getElementById("email")?.value.trim();
    const password = document.getElementById("password")?.value;

    if (!fullName || !birthDate || !inn || !phone || !email || !password) {
        alert("Заполните ФИО, дату рождения, ИНН, телефон, email и пароль!");
        return;
    }
    if (!/^\d{9}$/.test(inn)) {
        alert("ИНН должен содержать ровно 9 цифр!");
        return;
    }
    if (!isStrongPassword(password)) {
        alert("Пароль слишком простой: минимум 8 символов, заглавная и строчная буквы, цифра и спецсимвол.");
        return;
    }

    document.getElementById("step1").style.display = "none";
    document.getElementById("step2").style.display = "block";
    document.getElementById("st1").classList.remove("active");
    document.getElementById("st2").classList.add("active");
}

function goToStep1() {
    document.getElementById('step2').style.display = 'none';
    document.getElementById('step1').style.display = 'block';

    document.getElementById('st2').classList.remove('active');
    document.getElementById('st1').classList.add('active');
}

async function processForm(e) {
    e.preventDefault();

    const submitBtn = e.target.querySelector('button[type="submit"]');
    const oldBtnText = submitBtn ? submitBtn.textContent : '';
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Отправка...';
    }

    const formData = {
        fullName: document.getElementById('fullName').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        email: document.getElementById('email').value.trim(),
        password: document.getElementById('password').value,
        passport: document.getElementById('passport').value.trim(),
        serviceType: document.getElementById('serviceType').value,
        region: document.getElementById('region').value
    };

    try {
        const response = await fetch('/api/register-and-apply', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        if (response.ok && result.success) {
            localStorage.setItem('currentUserEmail', formData.email);
            alert(`Успешно! Пользователь и заявка ${result.appNumber} сохранены в MySQL.`);
            window.location.href = "application.html";
        } else {
            alert('Ошибка: ' + (result.error || 'Не удалось отправить заявку'));
        }
    } catch (err) {
        console.error('Ошибка запроса:', err);
        alert('Не удалось связаться с бэкенд-сервером (проверьте, запущен ли node server.js)');
    } finally {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = oldBtnText;
        }
    }
}

const dict = {
    ru: {
        title: "Миграционная служба РТ", m_home: "Главная", m_reg: "Подача заявки", m_apps: "Личный кабинет",
        s1: "1. Аккаунт заявителя", s2: "2. Данные для регистрации", acc_title: "Создание личного кабинета",
        lbl_fullname: "ФИО полностью *", lbl_phone: "Номер телефона *", lbl_email: "Email адрес *",
        lbl_pass: "Придумайте пароль *", btn_next: "Далее к заявке ➔", app_title: "Оформление миграционной заявки",
        lbl_passport: "Серия и номер паспорта *", lbl_service: "Вид услуги *", lbl_region: "Регион пребывания *",
        btn_back: "◄ Назад", btn_submit: "Зарегистрироваться и отправить ➔"
    },
    tj: {
        title: "Хизмати муҳоҷирати ҶТ", m_home: "Асосӣ", m_reg: "Пешниҳоди ариза", m_apps: "Кабинети шахсӣ",
        s1: "1. Ҳисоби аризадиҳанда", s2: "2. Маълумот барои ариза", acc_title: "Сохтани кабинети шахсӣ",
        lbl_fullname: "Н-Н-О пурра *", lbl_phone: "Рақами телефон *", lbl_email: "Почтаи электронӣ *",
        lbl_pass: "Рамз созед *", btn_next: "Идома додан ➔", app_title: "Расмиятдарории ариза",
        lbl_passport: "Силсила ва рақами паспорт *", lbl_service: "Намуди хизматрасонӣ *", lbl_region: "Минтақа *",
        btn_back: "◄ Ба қафо", btn_submit: "Равон кардан ➔"
    },
    en: {
        title: "Migration Service RT", m_home: "Home", m_reg: "Apply Now", m_apps: "Dashboard",
        s1: "1. Account", s2: "2. Application Data", acc_title: "Create Account",
        lbl_fullname: "Full Name *", lbl_phone: "Phone Number *", lbl_email: "Email *",
        lbl_pass: "Create Password *", btn_next: "Next to Application ➔", app_title: "Migration Registration",
        lbl_passport: "Passport Number *", lbl_service: "Service Type *", lbl_region: "Region *",
        btn_back: "◄ Back", btn_submit: "Register & Submit ➔"
    }
};

function setLang(lang) {
    document.querySelectorAll('[data-lang-key]').forEach(el => {
        const k = el.getAttribute('data-lang-key');
        if (dict[lang] && dict[lang][k]) el.innerText = dict[lang][k];
    });
}

const TJ_LOCATIONS = [
    // Города и районы Согдийской области
    "г. Худжанд, Согдийская область",
    "г. Бустон (Чкаловск), Согдийская область",
    "г. Гулистан (Кайраккум), Согдийская область",
    "г. Истаравшан, Согдийская область",
    "г. Пенджикент, Согдийская область",
    "г. Исфара, Согдийская область",
    "г. Канибадам, Согдийская область",
    "г. Истиклол (Табошар), Согдийская область",
    "Бободжон Гафуровский район, Согдийская область",
    "пгт Гафуров, Согдийская область",
    "Джаббор Расуловский район, Согдийская область",
    "пгт Мехробод, Согдийская область",
    "Спитаменский район, Согдийская область",
    "Аштский район, Согдийская область",
    "пгт Шайдон, Согдийская область",
    "Зафарабадский район, Согдийская область",
    "Шахристанский район, Согдийская область",
    "Гончинский (Деваштичский) район, Согдийская область",
    "Мастчохский район, Согдийская область",
    "Горный Мастчох (Кухистони Мастчох), Согдийская область",
    "Айнинский район, Согдийская область",

    // Душанбе и РРП
    "г. Душанбе — район Исмоили Сомони",
    "г. Душанбе — район Сино",
    "г. Душанбе — район Фирдавси",
    "г. Душанбе — район Шохмансур",
    "г. Вахдат, РРП",
    "г. Гиссар, РРП",
    "г. Турсунзаде, РРП",
    "г. Рогун, РРП",
    "Рудакинский район, РРП",
    "пгт Сомониён, РРП",
    "Варзобский район, РРП",
    "Файзабадский район, РРП",
    "Шахринавский район, РРП",
    "Нурабадский район, РРП",
    "Раштский район (Гарм), РРП",
    "Таджикабадский район, РРП",
    "Лахшский район (Джиргаталь), РРП",
    "Сангворский район (Тавильдара), РРП",

    // Хатлонская область
    "г. Бохтар (Курган-Тюбе), Хатлонская область",
    "г. Куляб, Хатлонская область",
    "г. Левакант (Сарбанд), Хатлонская область",
    "г. Нурек, Хатлонская область",
    "Кушониёнский район (Бохтарский), Хатлонская область",
    "Вахшский район, Хатлонская область",
    "Дангаринский район, Хатлонская область",
    "Восейский район, Хатлонская область",
    "Фархорский район, Хатлонская область",
    "Московский (Мир Сайид Алии Хамадони) район, Хатлонская область",
    "Пянджский район, Хатлонская область",
    "Кубодиёнский район, Хатлонская область",
    "Шахритусский район, Хатлонская область",
    "Носири Хусравский район, Хатлонская область",
    "Джайхунский (Кумсангирский) район, Хатлонская область",
    "Бальджуванский район, Хатлонская область",
    "Ховалингский район, Хатлонская область",
    "Темурмаликский район, Хатлонская область",
    "Муминабадский район, Хатлонская область",
    "Яванский район, Хатлонская область",
    "Абдурахмони Джами район, Хатлонская область",
    "Хуросонский район, Хатлонская область",
    "Леваканд / Колхозабад (Джалолиддин Балхи), Хатлонская область",

    // ГБАО
    "г. Хорог, ГБАО",
    "Шугнанский район, ГБАО",
    "Рошткалинский район, ГБАО",
    "Ишкашимский район, ГБАО",
    "Ванчский район, ГБАО",
    "Дарвазский (Калаи-Хумб) район, ГБАО",
    "Рушанский район, ГБАО",
    "Мургабский район, ГБАО"
];

function initLocationList() {
    const dl = document.getElementById("tjLocationsList");
    if (!dl) return;
    dl.innerHTML = TJ_LOCATIONS.map(loc => `<option value="${loc}"></option>`).join("");
    renderLocationSuggestions();
}

function renderLocationSuggestions() {
    const input = document.getElementById("residencePlace");
    const box = document.getElementById("locationHints");
    if (!input || !box) return;

    const q = input.value.trim().toLowerCase();
    const matches = q
        ? TJ_LOCATIONS.filter(item => item.toLowerCase().includes(q)).slice(0, 8)
        : ["г. Худжанд, Согдийская область", "г. Душанбе — район Сино", "г. Бохтар, Хатлонская область", "г. Куляб, Хатлонская область", "г. Хорог, ГБАО"];

    box.innerHTML = matches.map(loc => `
        <button type="button"
                onclick="selectLocation('${loc.replace(/'/g, "\\'")}')"
                style="padding:4px 9px;border-radius:999px;border:1px solid #cbd5e1;background:#f8fafc;color:#1f2937;font-size:12px;cursor:pointer;">
            ${loc}
        </button>
    `).join("");
}

function selectLocation(loc) {
    const input = document.getElementById("residencePlace");
    if (input) input.value = loc;
}

function isStrongPassword(pw) {
    return (
        pw.length >= 8 &&
        /[A-ZА-ЯЁ]/.test(pw) &&
        /[a-zа-яё]/.test(pw) &&
        /\d/.test(pw) &&
        /[^A-Za-zА-Яа-яЁё0-9]/.test(pw)
    );
}

function checkPasswordStrength() {
    const pwEl = document.getElementById("password");
    const infoEl = document.getElementById("passwordStrengthText");
    if (!pwEl || !infoEl) return;

    const pw = pwEl.value;
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[A-ZА-ЯЁ]/.test(pw) && /[a-zа-яё]/.test(pw)) score++;
    if (/\d/.test(pw)) score++;
    if (/[^A-Za-zА-Яа-яЁё0-9]/.test(pw)) score++;

    if (!pw) {
        infoEl.style.color = "#6b7280";
        infoEl.textContent = "Требования: от 8 символов, заглавная и строчная буквы, цифра, спецсимвол.";
        return;
    }

    if (score <= 1) {
        infoEl.style.color = "#b91c1c";
        infoEl.textContent = "Надёжность пароля: слабый";
    } else if (score <= 3) {
        infoEl.style.color = "#b45309";
        infoEl.textContent = "Надёжность пароля: средний (добавьте заглавную букву, цифру или символ)";
    } else {
        infoEl.style.color = "#15803d";
        infoEl.textContent = "Надёжность пароля: надёжный";
    }
}

function goToStep2() {
    const fullName = document.getElementById("fullName").value.trim();
    const birthDate = document.getElementById("birthDate").value;
    const inn = document.getElementById("inn").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!fullName || !birthDate || !inn || !phone || !email || !password) {
        alert("Заполните ФИО, дату рождения, ИНН, телефон, email и пароль!");
        return;
    }

    if (!/^\d{9}$/.test(inn)) {
        alert("ИНН должен содержать ровно 9 цифр!");
        return;
    }

    if (!isStrongPassword(password)) {
        alert("Пароль слишком простой: используйте минимум 8 символов, заглавную и строчную буквы, цифру и спецсимвол.");
        return;
    }

    document.getElementById("step1").style.display = "none";
    document.getElementById("step2").style.display = "block";
    document.getElementById("st1").classList.remove("active");
    document.getElementById("st2").classList.add("active");
}

function goToStep1() {
    document.getElementById("step2").style.display = "none";
    document.getElementById("step1").style.display = "block";
    document.getElementById("st2").classList.remove("active");
    document.getElementById("st1").classList.add("active");
}

async function processForm(e) {
    e.preventDefault();

    const residencePlace = document.getElementById("residencePlace").value.trim();
    const migrationReason = document.getElementById("migrationReason").value;

    if (!residencePlace) {
        alert("Укажите место проживания (город, район или область)!");
        return;
    }
    if (!migrationReason) {
        alert("Выберите причину миграции!");
        return;
    }

    const formData = {
        fullName: document.getElementById("fullName").value.trim(),
        birthDate: document.getElementById("birthDate").value,
        inn: document.getElementById("inn").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        email: document.getElementById("email").value.trim(),
        password: document.getElementById("password").value,
        residencePlace,
        migrationReason,
        passport: document.getElementById("passport").value.trim(),
        serviceType: document.getElementById("serviceType").value,
        region: document.getElementById("region").value
    };

    try {
        const response = await fetch("/api/register-and-apply", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData)
        });
        const result = await response.json();

        if (response.ok && result.success) {
            localStorage.setItem("currentUserEmail", formData.email);
            localStorage.setItem("lastApplicationMeta", JSON.stringify({
                appNumber: result.appNumber,
                birthDate: formData.birthDate,
                inn: formData.inn,
                residencePlace: formData.residencePlace,
                migrationReason: formData.migrationReason
            }));
            alert(`Успешно! Пользователь и заявка ${result.appNumber} сохранены.`);
            window.location.href = "application.html";
        } else {
            alert("Ошибка: " + (result.error || "Не удалось сохранить заявку"));
        }
    } catch (err) {
        console.error("Ошибка запроса:", err);
        alert("Не удалось связаться с сервером.");
    }
}

initLocationList();