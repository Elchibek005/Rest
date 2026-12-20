// Отзывы гостей.
// Впишите настоящие отзывы: имя гостя и текст. Пока поля пустые, на сайте видна заглушка.
// Текст можно оставить на одном языке: если перевода нет, показывается русский вариант.

const reviews = [
    { name: "", text: { ru: "", uz: "", kaa: "" } },
    { name: "", text: { ru: "", uz: "", kaa: "" } },
    { name: "", text: { ru: "", uz: "", kaa: "" } },
    { name: "", text: { ru: "", uz: "", kaa: "" } },
    { name: "", text: { ru: "", uz: "", kaa: "" } }
];

const reviewsEl = document.getElementById("reviews-list");

function renderReviews() {
    const lang = getLang();
    reviewsEl.innerHTML = "";

    reviews.forEach(review => {
        const text = review.text[lang] || review.text.ru;
        const card = document.createElement("article");
        card.className = "review-card" + (text ? "" : " placeholder");

        const stars = document.createElement("div");
        stars.className = "review-stars";
        stars.textContent = "★★★★★";

        const p = document.createElement("p");
        p.className = "review-text";
        p.textContent = text || t("reviews.placeholder");

        const name = document.createElement("div");
        name.className = "review-name";
        name.textContent = review.name || t("reviews.name");

        card.append(stars, p, name);
        reviewsEl.appendChild(card);
    });
}

document.addEventListener("languagechange", renderReviews);
renderReviews();
