// Тексты сайта на трёх языках: русский (ru), узбекский (uz), каракалпакский (kaa).
// Названия блюд не переводятся — они хранятся в js/menu.js.

const translations = {
    ru: {
        "nav.home": "Главная",
        "nav.menu": "Меню",
        "nav.contacts": "Контакты",
        "hero.eyebrow": "Ресторан · Тойхана",
        "hero.lead": "Свадьбы и торжества, которые запоминаются",
        "hero.cta": "Смотреть меню",
        "about.eyebrow": "О нас",
        "about.title": "Место для вашего главного дня",
        "about.p1": "HUMO — просторный и светлый зал для свадеб и больших торжеств. Белоснежный фасад с колоннами и золотыми узорами встречает гостей уже у входа.",
        "about.p2": "Мы готовим национальные и европейские блюда, накрываем щедрый дастархан и окружаем гостей заботой, чтобы вы могли просто наслаждаться праздником.",
        "features.title": "Почему HUMO",
        "features.hall.title": "Просторный зал",
        "features.hall.text": "Места хватит и для большой свадьбы, и для семейного торжества.",
        "features.food.title": "Богатое меню",
        "features.food.text": "Салаты, горячие блюда, выпечка и щедрый дастархан.",
        "features.care.title": "Забота о гостях",
        "features.care.text": "Красивая сервировка, внимательное обслуживание и уют.",
        "teaser.title": "Свадебное меню",
        "teaser.text": "Салаты, горячие блюда, дастархан и напитки, которые мы готовим для ваших гостей.",
        "teaser.cta": "Открыть меню",
        "contacts.title": "Контакты",
        "contacts.text": "Свяжитесь с нами, чтобы обсудить ваше торжество.",
        "contacts.phone": "Телефон",
        "contacts.address": "Адрес",
        "contacts.social": "Соцсети",
        "contacts.soon": "Скоро появится",
        "contacts.map": "Открыть в Яндекс Картах",
        "contacts.addressText": "ул. Бегис Батир, 1А, махалля Наурыз, Ходжейли, Республика Каракалпакстан",
        "reviews.title": "Отзывы гостей",
        "reviews.placeholder": "Здесь будет отзыв гостя",
        "reviews.name": "Имя гостя",
        "reviews.sample": "Пример отзыва",
        "footer.rights": "Все права защищены",
        "menu.title": "Свадебное меню",
        "menu.lead": "Блюда, которые мы готовим для вашего торжества",
        "menu.all": "Все",
        "cat.salads": "Салаты",
        "cat.assorti": "Ассорти",
        "cat.soups": "Супы",
        "cat.hot": "Горячие блюда",
        "cat.shashlik": "Шашлык",
        "cat.dastarkhan": "Дастархан",
        "cat.drinks": "Напитки",
        "cat.alcohol": "Спиртные напитки"
    },

    uz: {
        "nav.home": "Bosh sahifa",
        "nav.menu": "Menyu",
        "nav.contacts": "Aloqa",
        "hero.eyebrow": "Restoran · To'yxona",
        "hero.lead": "Esda qoladigan to'ylar va tantanalar",
        "hero.cta": "Menyuni ko'rish",
        "about.eyebrow": "Biz haqimizda",
        "about.title": "Eng muhim kuningiz uchun maskan",
        "about.p1": "HUMO — to'ylar va katta tantanalar uchun keng va yorug' zal. Ustunli oppoq fasad va oltin naqshlar mehmonlarni eshik oldidayoq kutib oladi.",
        "about.p2": "Biz milliy va yevropa taomlarini tayyorlaymiz, to'kin dasturxon yozamiz va mehmonlaringizga g'amxo'rlik qilamiz — siz esa bayramdan zavqlaning.",
        "features.title": "Nega HUMO",
        "features.hall.title": "Keng zal",
        "features.hall.text": "Katta to'y uchun ham, oilaviy tantana uchun ham joy yetarli.",
        "features.food.title": "Boy menyu",
        "features.food.text": "Salatlar, issiq taomlar, pishiriqlar va to'kin dasturxon.",
        "features.care.title": "Mehmonlarga e'tibor",
        "features.care.text": "Chiroyli bezak, e'tiborli xizmat va qulaylik.",
        "teaser.title": "To'y menyusi",
        "teaser.text": "Mehmonlaringiz uchun tayyorlaydigan salatlar, issiq taomlar, dasturxon va ichimliklar.",
        "teaser.cta": "Menyuni ochish",
        "contacts.title": "Aloqa",
        "contacts.text": "Tantanangizni muhokama qilish uchun biz bilan bog'laning.",
        "contacts.phone": "Telefon",
        "contacts.address": "Manzil",
        "contacts.social": "Ijtimoiy tarmoqlar",
        "contacts.soon": "Tez orada",
        "contacts.map": "Yandex Xaritada ochish",
        "contacts.addressText": "Begis Batir ko'chasi, 1A, Navro'z mahallasi, Xo'jayli, Qoraqalpog'iston Respublikasi",
        "reviews.title": "Mehmonlar fikrlari",
        "reviews.placeholder": "Bu yerda mehmon fikri bo'ladi",
        "reviews.name": "Mehmon ismi",
        "reviews.sample": "Fikr namunasi",
        "footer.rights": "Barcha huquqlar himoyalangan",
        "menu.title": "To'y menyusi",
        "menu.lead": "Tantanangiz uchun tayyorlaydigan taomlarimiz",
        "menu.all": "Barchasi",
        "cat.salads": "Salatlar",
        "cat.assorti": "Assorti",
        "cat.soups": "Sho'rvalar",
        "cat.hot": "Issiq taomlar",
        "cat.shashlik": "Shashlik",
        "cat.dastarkhan": "Dasturxon",
        "cat.drinks": "Ichimliklar",
        "cat.alcohol": "Spirtli ichimliklar"
    },

    kaa: {
        "nav.home": "Bas bet",
        "nav.menu": "Menyu",
        "nav.contacts": "Baylanıs",
        "hero.eyebrow": "Restoran · Toyxana",
        "hero.lead": "Este qalatuǵın toylar hám bayramlar",
        "hero.cta": "Menyunı kóriw",
        "about.eyebrow": "Biz haqqımızda",
        "about.title": "Eń áhmiyetli kúnińiz ushın orın",
        "about.p1": "HUMO — toylar hám úlken bayramlar ushın keń hám jaqtı zal. Baǵanalı appaq fasad hám altın naǵıslar mexmanlardı esik aldında-aq kútip aladı.",
        "about.p2": "Biz milliy hám evropa awqatların tayarlaymız, mol dasturxan jayamız hám mexmanlarıńızǵa ǵamxorlıq etemiz — al siz bayramnan lázzet alıń.",
        "features.title": "Nege HUMO",
        "features.hall.title": "Keń zal",
        "features.hall.text": "Úlken toy ushın da, shańaraq bayramı ushın da orın jetkilikli.",
        "features.food.title": "Bay menyu",
        "features.food.text": "Salatlar, ıssı awqatlar, pisiriqlar hám mol dasturxan.",
        "features.care.title": "Mexmanlarǵa itibar",
        "features.care.text": "Ádemi bezew, itibarlı xızmet hám qolaylıq.",
        "teaser.title": "Toy menyusi",
        "teaser.text": "Mexmanlarıńız ushın tayarlaytuǵın salatlar, ıssı awqatlar, dasturxan hám ishimlikler.",
        "teaser.cta": "Menyunı ashıw",
        "contacts.title": "Baylanıs",
        "contacts.text": "Bayramıńızdı talqılaw ushın biz benen baylanısıń.",
        "contacts.phone": "Telefon",
        "contacts.address": "Mánzil",
        "contacts.social": "Sociallıq tarmaqlar",
        "contacts.soon": "Tez arada",
        "contacts.map": "Yandex Kartada ashıw",
        "contacts.addressText": "Begis Batır kóshesi, 1A, Nawrız máhellesi, Xojeli, Qaraqalpaqstan Respublikası",
        "reviews.title": "Mexmanlar pikirleri",
        "reviews.placeholder": "Bul jerde mexmannıń pikiri boladı",
        "reviews.name": "Mexmannıń atı",
        "reviews.sample": "Pikir úlgisi",
        "footer.rights": "Barlıq huqıqlar qorǵalǵan",
        "menu.title": "Toy menyusi",
        "menu.lead": "Bayramıńız ushın tayarlaytuǵın awqatlarımız",
        "menu.all": "Barlıǵı",
        "cat.salads": "Salatlar",
        "cat.assorti": "Assorti",
        "cat.soups": "Sorpalar",
        "cat.hot": "Issı awqatlar",
        "cat.shashlik": "Shashlıq",
        "cat.dastarkhan": "Dasturxan",
        "cat.drinks": "Ishimlikler",
        "cat.alcohol": "Spirtli ishimlikler"
    }
};

const LANGS = ["ru", "uz", "kaa"];

// Язык можно задать ссылкой: index.html?lang=uz
const urlLang = new URLSearchParams(location.search).get("lang");
if (LANGS.includes(urlLang)) localStorage.setItem("humo-lang", urlLang);

function getLang() {
    const saved = localStorage.getItem("humo-lang");
    return LANGS.includes(saved) ? saved : "ru";
}

function t(key) {
    const lang = getLang();
    return translations[lang][key] ?? translations.ru[key] ?? key;
}

function applyTranslations() {
    const lang = getLang();
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(el => {
        el.textContent = t(el.dataset.i18n);
    });

    document.querySelectorAll(".lang-switch button").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    document.dispatchEvent(new CustomEvent("languagechange", { detail: lang }));
}

document.querySelectorAll(".lang-switch button").forEach(btn => {
    btn.addEventListener("click", () => {
        localStorage.setItem("humo-lang", btn.dataset.lang);
        applyTranslations();
    });
});

document.getElementById("year").textContent = new Date().getFullYear();

applyTranslations();
