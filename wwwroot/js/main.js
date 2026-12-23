// Тексты для мультиязычности
const translations = {
    ru: {
        service_title: "Миграционная служба",
        service_sub: "Республики Таджикистан",
        menu_main: "Главная",
        menu_history: "История",
        menu_holidays: "Праздники",
        menu_gallery: "Галерея",
        menu_anthem: "Гимн",
        menu_register: "Подача заявки",
        menu_apps: "Заявки",
        hero_subtitle: "ГОСУДАРСТВЕННАЯ ИНФОРМАЦИОННАЯ СИСТЕМА",
        hero_h1_1: "Миграционный учет",
        hero_h1_2: "Таджикистана",
        hero_giant: "ТАДЖИКИСТАН",
        hero_desc: "Официальный информационный портал миграционной службы. Здесь вы можете ознакомиться с историей, законодательством, культурой Республики Таджикистан и подать документы на учет.",
        btn_apply: "Перейти к подаче заявки ➔",
        info_card_title: "Единый реестр",
        info_card_desc: "Электронная система обеспечения прозрачности и удобства миграционного учета в Республике Таджикистан.",
        sec_history_sub: "ВЕЛИКОЕ НАСЛЕДИЕ",
        sec_history_title: "История и Культура",
        sec_holidays_sub: "КАЛЕНДАРЬ",
        sec_holidays_title: "Государственные Праздники",
        footer_contacts: "Контакты",
        footer_info: "Информация",
        h7_title: "День матери",
        h7_desc: "Официально отмечается в один день с Международным женским днем для почитания женщин и матерей.",
        h8_title: "День фалака",
        h8_desc: "Праздник традиционного таджикского музыкального жанра и культурного наследия.",
        h6_title: "День Конституции",
        h6_desc: "Празднование принятия основного закона Республики Таджикистан, гарантирующего права и свободы граждан.",
        hist_h3: "Древняя земля, великие цивилизации и современный Таджикистан",
        hist_text: `
            <p style="margin-bottom: 12px;">Таджикистан — страна с глубокими историческими корнями и богатейшим культурным наследием. На этих землях процветали древнейшие государственные образования и цивилизации Центральной Азии: Согдиана, Бактрия, Хорезм и Маргиана. Проходящий через эту территорию Великий шелковый путь способствовал культурному и экономическому обмену между Востоком и Западом.</p>
            <p style="margin-bottom: 12px;">Особое место занимает эпоха правления династии Саманидов (IX–X века) — золотой век науки, литературы и архитектуры. В этот период сформировался классический таджикский язык и закладывались основы национальной идентичности. Бухара и Самарканд стали крупнейшими мировыми центрами науки, где творили Абу Али ибн Сина (Авиценна), Абуабдулло Рудаки, Фирдоуси и Аль-Бируни.</p>
            <p style="margin-bottom: 12px;">Сквозь века и иноземные завоевания таджикский народ сумел сохранить свой язык, самобытную культуру и традиции. В XX веке была образована Таджикская ССР, заложившая основу современной индустрии, науки и образования.</p>
            <p>9 сентября 1991 года была провозглашена независимость Республики Таджикистан. Сегодня суверенный Таджикистан — это динамично развивающееся государство, сочетающее глубокое историческое наследие с современными электронными и цифровыми технологиями.</p>
        `,
        title: "Миграционная служба РТ", m_home: "Главная", m_reg: "Подача заявки", m_apps: "Личный кабинет",
        s1: "1. Аккаунт заявителя", s2: "2. Данные для регистрации", acc_title: "Создание личного кабинета",
        lbl_fullname: "ФИО полностью *", lbl_phone: "Номер телефона *", lbl_email: "Email адрес *",
        lbl_pass: "Придумайте пароль *", btn_next: "Далее к заявке ➔", app_title: "Оформление миграционной заявки",
        lbl_passport: "Серия и номер паспорта *", lbl_service: "Вид услуги *", lbl_region: "Регион пребывания *",
        btn_back: "◄ Назад", btn_submit: "Зарегистрироваться и отправить ➔",
        lbl_birthDate: "Дата рождения *",
        lbl_inn: "ИНН (9 цифр) *",
        ph_fullname: "Абдухаликова Азиза Хасановна",
        ph_inn: "123456789",
        ph_phone: "+992 92 000 00 00",
        ph_email: "example@mail.tj",
        ph_password: "Минимум 8 символов: A-z, 0-9, !@#$",
        pwd_hint: "Требования: от 8 символов, заглавная и строчная буквы, цифра, спецсимвол.",
        lbl_residence: "Место проживания (город, район или область РТ) *",
        ph_residence: "Начните вводить: Худжанд, Душанбе, Согдийская, Бохтар, Куляб, Пенджикент...",
        lbl_reason: "Причина миграции / перемещения *",
        opt_reason_empty: "Выберите причину...",
        ph_passport: "A0000000",
        reason_work: "Трудовая деятельность (по контракту / патенту)",
        reason_study: "Обучение / стажировка / научный обмен",
        reason_family: "Воссоединение семьи",
        reason_marriage: "Заключение брака / семейные обстоятельства",
        reason_repatriation: "Репатриация / возвращение на историческую Родину",
        reason_medical: "Медицинское обследование и лечение",
        reason_business: "Предпринимательство / бизнес / инвестиции",
        reason_trip: "Служебная командировка / профессиональная деятельность",
        reason_tourism: "Туризм / культурный или частный визит",
        reason_emergency: "Экологические или вынужденные обстоятельства",
        reason_other: "Иная законная причина",
        srv_temp: "Временная регистрация",
        srv_work: "Учет трудовой деятельности",
        srv_visa: "Визовое продление",
        srv_resettler: "Оформление статуса переселенца / репатрианта",
        reg_dushanbe: "г. Душанбе",
        reg_sughd: "Согдийская область",
        reg_khatlon: "Хатлонская область",
        reg_rrp: "РРП (Районы республиканского подчинения)",
        reg_gbao: "ГБАО (Горно-Бадахшанская автономная область)"
    },
    tj: {
        service_title: "Хизмати муҳоҷират",
        service_sub: "Ҷумҳурии Тоҷикистон",
        menu_main: "Асосӣ",
        menu_history: "Таърих",
        menu_holidays: "Идҳо",
        menu_gallery: "Нигористон",
        menu_anthem: "Суруд",
        menu_register: "Пешниҳоди ариза",
        menu_apps: "Аризаҳо",
        hero_subtitle: "СИСТЕМАИ ИТТИЛООТИИ ДАВЛАТӢ",
        hero_h1_1: "Ба расмиятдарории",
        hero_h1_2: "Муҳоҷирати Тоҷикистон",
        hero_giant: "ТОҶИКИСТОН",
        hero_desc: "Портали расмии иттилоотии хизмати муҳоҷират. Дар ин ҷо шумо метавонед бо таърих, қонунгузорӣ ва фарҳанги Ҷумҳурии Тоҷикистон шинос шавед.",
        btn_apply: "Гузариш ба пешниҳоди ариза ➔",
        info_card_title: "Реестри ягона",
        info_card_desc: "Системаи электронии таъмини шаффофият ва қулайии баҳисобгирии муҳоҷират.",
        sec_history_sub: "МЕРОСИ БУЗУРГ",
        sec_history_title: "Таърих ва Фарҳанг",
        sec_holidays_sub: "ТАКВИМ",
        sec_holidays_title: "Идҳои Давлатӣ",
        footer_contacts: "Тамос",
        footer_info: "Иттилоот",
        h7_title: "Рӯзи Модар",
        h7_desc: "Расан дар як рӯз бо Рӯзи байналмилалии занон барои эҳтироми занон ва модарон ҷашн гирифта мешавад.",
        h8_title: "Рӯзи Фалак",
        h8_desc: "Ҷашни жанри мусиқии анъанавии тоҷик ва мероси фарҳангӣ.",
        h6_title: "Рӯзи Конститутсия",
        h6_desc: "Ҷашни қабули қонуни асосии Ҷумҳурии Тоҷикистон, ки ҳуқуқ ва озодиҳои шаҳрвандонро кафолат медиҳад.",
        hist_h3: "Замини аҷдодӣ, тамаддунҳои бузург ва Тоҷикистони муосир",
        hist_text: `
            <p style="margin-bottom: 12px;">Тоҷикистон кишварест дорои решаҳои амиқи таърихӣ ва мероси ғании фарҳангӣ. Дар ин заминҳо давлатҳо ва тамаддунҳои қадимитарини Осиёи Марказӣ: Суғд, Бохтар, Хоразм ва Марғиён шукуфон буданд. Шоҳроҳи бузурги абрешим, ки аз ин ҳудуд мегузашт, ба мубодилаи фарҳангӣ ва иқтисодии байни Шарқу Ғарб мусоидат мекард.</p>
            <p style="margin-bottom: 12px;">Ҷои махсусро давраи ҳукмронии сулолаи Сомониён (асрҳои IX–X) — асри тиллоии илм, адабиёт ва меъморӣ ишғол мекунад. Дар ин давра забони классикии тоҷикӣ шакл гирифта, таҳкурсии ҳувияти миллӣ гузошта шуд. Бухоро ва Самарқанд бузургтарин марказҳои илмии ҷаҳон шуданд, ки дар онҳо Абуалӣ ибни Сино, Абуабдуллоҳи Рӯдакӣ, Фирдавсӣ ва Берунӣ эҷод кардаанд.</p>
            <p style="margin-bottom: 12px;">Пайваста аз асрҳо ва истилоҳои аҷнабӣ халқи тоҷик тавонист забон, фарҳанг ва анъанаҳои худтаъсиси худро ҳифз намояд. Дар асри XX ҶШС Тоҷикистон ташкил ёфт, ки таҳкурсии саноат, илм ва маорифи муосирро гузошт.</p>
            <p>9 сентябри соли 1991 Истиқлолияти Ҷумҳурии Тоҷикистон эълон карда шуд. Имрӯз Тоҷикистони соҳибистиқлол давлати босуръат рушдёбанда мебошад, ки мероси амиқи таърихиро бо технологияҳои муосири электронӣ ва рақамӣ пайванд медиҳад.</p>
        `,
        title: "Хизмати муҳоҷирати ҶТ", m_home: "Асосӣ", m_reg: "Пешниҳоди ариза", m_apps: "Кабинети шахсӣ",
        s1: "1. Ҳисоби аризадиҳанда", s2: "2. Маълумот барои ариза", acc_title: "Сохтани кабинети шахсӣ",
        lbl_fullname: "Н-Н-О пурра *", lbl_phone: "Рақами телефон *", lbl_email: "Почтаи электронӣ *",
        lbl_pass: "Рамз созед *", btn_next: "Идома додан ➔", app_title: "Расмиятдарории ариза",
        lbl_passport: "Силсила ва рақами паспорт *", lbl_service: "Намуди хизматрасонӣ *", lbl_region: "Минтақа *",
        btn_back: "◄ Ба қафо", btn_submit: "Равон кардан ➔",
        lbl_birthDate: "Санаи таваллуд *",
        lbl_inn: "РМА / ИНН (9 рақам) *",
        ph_fullname: "Абдухаликова Азиза Хасановна",
        ph_inn: "123456789",
        ph_phone: "+992 92 000 00 00",
        ph_email: "example@mail.tj",
        ph_password: "Ҳадди ақал 8 аломат: A-z, 0-9, !@#$",
        pwd_hint: "Талабот: аз 8 аломат, ҳарфи калон ва хурд, рақам, аломати махсус.",
        lbl_residence: "Ҷои истиқомат (шаҳр, ноҳия ё вилояти ҶТ) *",
        ph_residence: "Ворид кунед: Хуҷанд, Душанбе, Суғд, Бохтар, Кӯлоб, Панҷакент...",
        lbl_reason: "Сабаби муҳоҷират / рафтуомад *",
        opt_reason_empty: "Сабабро интихоб кунед...",
        ph_passport: "A0000000",
        reason_work: "Фаъолияти меҳнатӣ (бо шартнома / патент)",
        reason_study: "Таҳсил / таҷрибаомӯзӣ / мубодилаи илмӣ",
        reason_family: "Муттаҳидшавии оила",
        reason_marriage: "Ақди никоҳ / ҳолатҳои оилавӣ",
        reason_repatriation: "Репатриатсия / бозгашт ба Ватани таърихӣ",
        reason_medical: "Муоина ва табобати тиббӣ",
        reason_business: "Соҳибкорӣ / тиҷорат / сармоягузорӣ",
        reason_trip: "Сафари хизматӣ / фаъолияти касбӣ",
        reason_tourism: "Сайёҳӣ / сафари фарҳангӣ ё шахсӣ",
        reason_emergency: "Ҳолатҳои экологӣ ё маҷбурӣ",
        reason_other: "Сабаби дигари қонунӣ",
        srv_temp: "Бақайдгирии муваққатӣ",
        srv_work: "Баҳисобгирии фаъолияти меҳнатӣ",
        srv_visa: "Тамдиди раводид",
        srv_resettler: "Ба расмиятдарории мақоми муҳоҷири экологӣ / репатриант",
        reg_dushanbe: "ш. Душанбе",
        reg_sughd: "Вилояти Суғд",
        reg_khatlon: "Вилояти Хатлон",
        reg_rrp: "НТҶ (Ноҳияҳои тобеи ҷумҳурӣ)",
        reg_gbao: "ВМКБ (Вилояти Мухтори Кӯҳистони Бадахшон)"
    },
    en: {
        service_title: "Migration Service",
        service_sub: "Republic of Tajikistan",
        menu_main: "Home",
        menu_history: "History",
        menu_holidays: "Holidays",
        menu_gallery: "Gallery",
        menu_anthem: "Anthem",
        menu_register: "Submit Application",
        menu_apps: "Applications",
        hero_subtitle: "STATE INFORMATION SYSTEM",
        hero_h1_1: "Migration Control",
        hero_h1_2: "of Tajikistan",
        hero_giant: "TAJIKISTAN",
        hero_desc: "Official information portal of the migration service. Learn about the history, laws, and culture of the Republic of Tajikistan.",
        btn_apply: "Go to application form ➔",
        info_card_title: "Unified Register",
        info_card_desc: "Electronic system ensuring transparency and efficiency in migration tracking.",
        sec_history_sub: "GREAT HERITAGE",
        sec_history_title: "History & Culture",
        sec_holidays_sub: "CALENDAR",
        sec_holidays_title: "National Holidays",
        footer_contacts: "Contacts",
        footer_info: "Information",
        h7_title: "Mother's Day",
        h7_desc: "Officially celebrated on International Women's Day to honor women and mothers.",
        h8_title: "Falak Day",
        h8_desc: "Celebration of traditional Tajik musical genre and cultural heritage.",
        h6_title: "Constitution Day",
        h6_desc: "Celebration of the adoption of the fundamental law of the Republic of Tajikistan, guaranteeing human rights and freedoms.",
        hist_h3: "Ancient Land, Great Civilizations, and Modern Tajikistan",
        hist_text: `
            <p style="margin-bottom: 12px;">Tajikistan is a country with deep historical roots and a rich cultural heritage. Ancient state formations and civilizations of Central Asia flourished on these lands: Sogdiana, Bactria, Khwarazm, and Margiana. The Silk Road passing through this territory facilitated cultural and economic exchange between East and West.</p>
            <p style="margin-bottom: 12px;">A special place is occupied by the Samanid dynasty era (9th–10th centuries) — the golden age of science, literature, and architecture. During this period, the classical Tajik language was formed and the foundations of national identity were laid. Bukhara and Samarkand became major world centers of science.</p>
            <p style="margin-bottom: 12px;">Through centuries of foreign conquests, the Tajik people managed to preserve their language, unique culture, and traditions. In the 20th century, the Tajik SSR was established, laying the foundation for modern industry, science, and education.</p>
            <p>On September 9, 1991, the independence of the Republic of Tajikistan was proclaimed. Today, sovereign Tajikistan is a dynamically developing state that combines deep historical heritage with modern electronic and digital technologies.</p>
        `,
        title: "Migration Service RT", m_home: "Home", m_reg: "Apply Now", m_apps: "Dashboard",
        s1: "1. Account", s2: "2. Application Data", acc_title: "Create Account",
        lbl_fullname: "Full Name *", lbl_phone: "Phone Number *", lbl_email: "Email *",
        lbl_pass: "Create Password *", btn_next: "Next to Application ➔", app_title: "Migration Registration",
        lbl_passport: "Passport Number *", lbl_service: "Service Type *", lbl_region: "Region *",
        btn_back: "◄ Back", btn_submit: "Register & Submit ➔",
        lbl_birthDate: "Date of Birth *",
        lbl_inn: "TIN / INN (9 digits) *",
        ph_fullname: "Abdukhalikova Aziza Khasanovna",
        ph_inn: "123456789",
        ph_phone: "+992 92 000 00 00",
        ph_email: "example@mail.tj",
        ph_password: "At least 8 chars: A-z, 0-9, !@#$",
        pwd_hint: "Requirements: 8+ chars, uppercase & lowercase letters, digit, special symbol.",
        lbl_residence: "Place of Residence (city, district, or region of TJ) *",
        ph_residence: "Start typing: Khujand, Dushanbe, Sughd, Bokhtar, Kulob, Panjakent...",
        lbl_reason: "Reason for Migration / Travel *",
        opt_reason_empty: "Select a reason...",
        ph_passport: "A0000000",
        reason_work: "Employment (contract / patent)",
        reason_study: "Study / internship / academic exchange",
        reason_family: "Family reunification",
        reason_marriage: "Marriage / family circumstances",
        reason_repatriation: "Repatriation / return to homeland",
        reason_medical: "Medical examination and treatment",
        reason_business: "Entrepreneurship / business / investment",
        reason_trip: "Business trip / professional activity",
        reason_tourism: "Tourism / cultural or private visit",
        reason_emergency: "Environmental or forced circumstances",
        reason_other: "Other lawful reason",
        srv_temp: "Temporary registration",
        srv_work: "Labor activity registration",
        srv_visa: "Visa extension",
        srv_resettler: "Resettler / repatriate status registration",
        reg_dushanbe: "Dushanbe",
        reg_sughd: "Sughd Region",
        reg_khatlon: "Khatlon Region",
        reg_rrp: "DRS (Districts of Republican Subordination)",
        reg_gbao: "GBAO (Gorno-Badakhshan Autonomous Region)"
    }
};

window.translations = translations;

// Функция переключения языков
function setLanguage(lang) {
    const chosen = translations[lang] ? lang : "tj";
    localStorage.setItem("site_lang", chosen);
    document.documentElement.lang = chosen === "tj" ? "tg" : chosen;

    document.querySelectorAll(".lang-switch").forEach(btn => {
        const btnLang = btn.dataset.lang || (btn.textContent || "").trim().toLowerCase();
        btn.classList.toggle("active", btnLang === chosen);
    });

    const dict = translations[chosen];
    document.querySelectorAll("[data-lang-key]").forEach(el => {
        const key = el.getAttribute("data-lang-key");
        if (dict && Object.prototype.hasOwnProperty.call(dict, key)) {
            el.innerHTML = dict[key];
        }
    });

    document.querySelectorAll("[data-lang-ph]").forEach(el => {
        const key = el.getAttribute("data-lang-ph");
        if (dict && Object.prototype.hasOwnProperty.call(dict, key)) {
            el.setAttribute("placeholder", dict[key]);
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const savedLang = localStorage.getItem("site_lang") || "tj";
    setLanguage(savedLang);
});