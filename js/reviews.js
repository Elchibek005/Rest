// Отзывы гостей.
// Сейчас стоят ПРИМЕРЫ (sample: true): на сайте они подписаны «Пример отзыва».
// Чтобы поставить настоящий отзыв: впишите текст и имя гостя и уберите sample: true.
// Текст можно оставить на одном языке: если перевода нет, показывается русский вариант.

const reviews = [
    { sample: true, name: "", text: {
        ru: "Красивый светлый зал, вкусный плов и внимательные официанты. Гости остались довольны.",
        uz: "Chiroyli yorug' zal, mazali osh va e'tiborli ofitsiantlar. Mehmonlar mamnun bo'lishdi.",
        kaa: "Ádemi jaqtı zal, mazalı palaw hám itibarlı ofitsiantlar. Mexmanlar razı boldı." } },
    { sample: true, name: "", text: {
        ru: "Отмечали свадьбу на 300 гостей, всё прошло без единой заминки.",
        uz: "300 mehmonlik to'yni nishonladik, hammasi bir maromda o'tdi.",
        kaa: "300 mexmanlıq toydı belgiledik, bári bir tegis ótti." } },
    { sample: true, name: "", text: {
        ru: "Щедрый дастархан и большой выбор салатов. Отдельное спасибо за шашлык.",
        uz: "To'kin dasturxon va salatlarning katta tanlovi. Shashlik uchun alohida rahmat.",
        kaa: "Mol dasturxan hám salatlardıń úlken tańlawı. Shashlıq ushın ayrıqsha raxmet." } },
    { sample: true, name: "", text: {
        ru: "Удобное расположение и уютная атмосфера, приятно провести праздник.",
        uz: "Qulay joylashuv va shinam muhit, bayramni o'tkazish yoqimli.",
        kaa: "Qolaylı jaylasıw hám jaylı ortalıq, bayramdı ótkeriw jaǵımlı." } },
    { sample: true, name: "", text: {
        ru: "Персонал помог со всеми деталями праздника. Рекомендуем HUMO.",
        uz: "Xodimlar bayramning barcha tafsilotlarida yordam berishdi. HUMOni tavsiya qilamiz.",
        kaa: "Xızmetkerler bayramnıń barlıq detallarında járdem berdi. HUMOnı usınıs etemiz." } }
];

const reviewsEl = document.getElementById("reviews-list");

function renderReviews() {
    const lang = getLang();
    reviewsEl.innerHTML = "";

    reviews.forEach(review => {
        const text = review.text[lang] || review.text.ru;
        const card = document.createElement("article");
        card.className = "review-card" + (text && !review.sample ? "" : " placeholder");

        const stars = document.createElement("div");
        stars.className = "review-stars";
        stars.textContent = "★★★★★";

        const p = document.createElement("p");
        p.className = "review-text";
        p.textContent = text || t("reviews.placeholder");

        const name = document.createElement("div");
        name.className = "review-name";
        name.textContent = review.sample ? t("reviews.sample") : (review.name || t("reviews.name"));

        card.append(stars, p, name);
        reviewsEl.appendChild(card);
    });
}

document.addEventListener("languagechange", renderReviews);
renderReviews();
