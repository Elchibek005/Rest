// Свадебное меню.
// Названия блюд не переводятся. Короткие описания — на трёх языках.
// Чтобы добавить блюдо, скопируйте одну строку и поменяйте текст.
// Можно добавить фото: image: "images/menu/plov.jpg"

const categories = ["salads", "assorti", "soups", "hot", "dastarkhan", "drinks"];

const dishes = [
    // ---------- Салаты ----------
    { name: "Цезарь", category: "salads", desc: {
        ru: "С курицей, сухариками, сыром и соусом", uz: "Tovuq, suxarik, pishloq va sous bilan", kaa: "Tawıq, suxarik, sır hám sous penen" } },
    { name: "Нежный", category: "salads", desc: {
        ru: "Лёгкий салат с овощами и яйцом", uz: "Sabzavot va tuxumli yengil salat", kaa: "Palız ónimleri hám máyekli jeńil salat" } },
    { name: "Гнездо", category: "salads", desc: {
        ru: "С куриной грудкой и хрустящим картофелем", uz: "Tovuq to'shi va qarsildoq kartoshka bilan", kaa: "Tawıq tósi hám qıtırlaq kartoshka penen" } },
    { name: "Испанский салат", category: "salads", desc: {
        ru: "Мясо, свежие овощи и паприка", uz: "Go'sht, yangi sabzavotlar va paprika", kaa: "Gósh, jańa palız ónimleri hám paprika" } },
    { name: "Китайский салат", category: "salads", desc: {
        ru: "Острый, с мясом и овощами", uz: "Achchiq, go'sht va sabzavotlar bilan", kaa: "Ashshı, gósh hám palız ónimleri menen" } },
    { name: "Тёщин язык", category: "salads", desc: {
        ru: "С говяжьим языком и сыром", uz: "Mol tili va pishloq bilan", kaa: "Sıyır tili hám sır penen" } },
    { name: "Оливье", category: "salads", desc: {
        ru: "Классический праздничный салат", uz: "Klassik bayram salati", kaa: "Klassikalıq bayram salatı" } },
    { name: "Французский салат", category: "salads", desc: {
        ru: "Слоёный салат с овощами", uz: "Sabzavotli qatlamli salat", kaa: "Palız ónimli qatlamlı salat" } },
    { name: "Винегрет", category: "salads", desc: {
        ru: "Свёкла и овощи с маслом", uz: "Lavlagi va sabzavotlar, yog' bilan", kaa: "Qızılsha hám palız ónimleri, may menen" } },
    { name: "Витаминка", category: "salads", desc: {
        ru: "Свёкла, яблоко, орехи и изюм", uz: "Lavlagi, olma, yong'oq va mayiz", kaa: "Qızılsha, alma, ǵoza hám miyiz" } },
    { name: "Хрустящий баклажан", category: "salads", desc: {
        ru: "В кисло-сладком соусе", uz: "Nordon-shirin sousda", kaa: "Qıshqıl-dushshı sousta" } },
    { name: "Капустный салат", category: "salads", desc: {
        ru: "Свежая капуста с овощами и зеленью", uz: "Yangi karam, sabzavot va ko'katlar", kaa: "Jańa kapusta, palız ónimleri hám kók" } },
    { name: "Свежий салат", category: "salads", desc: {
        ru: "Помидоры, огурцы и зелень", uz: "Pomidor, bodring va ko'katlar", kaa: "Pomidor, qıyar hám kók" } },

    // ---------- Ассорти ----------
    { name: "Мясное ассорти", category: "assorti", desc: {
        ru: "Колбасы, казы, язык, рулет и сыр", uz: "Kolbasalar, qazi, til, rulet va pishloq", kaa: "Kolbasalar, qazı, til, rulet hám sır" } },
    { name: "Маринованное ассорти", category: "assorti", desc: {
        ru: "Соленья, маринованные грибы и капуста", uz: "Tuzlamalar, marinadlangan qo'ziqorin va karam", kaa: "Duzlamalar, marinadlanǵan qozıqarın hám kapusta" } },

    // ---------- Супы ----------
    { name: "Нохат шорпа", category: "soups", desc: {
        ru: "Суп с нутом и мясом", uz: "No'xat va go'shtli sho'rva", kaa: "Noqat hám góshli sorpa" } },
    { name: "Мампар", category: "soups", desc: {
        ru: "Суп с мясом, овощами и тестом", uz: "Go'sht, sabzavot va xamirli sho'rva", kaa: "Gósh, palız ónimleri hám qamırlı sorpa" } },

    // ---------- Горячие блюда ----------
    { name: "Плов", category: "hot", desc: {
        ru: "Традиционный свадебный плов", uz: "An'anaviy to'y oshi", kaa: "Dástúriy toy palawı" } },
    { name: "Куырдак", category: "hot", desc: {
        ru: "Жаркое из мяса с картофелем", uz: "Go'sht va kartoshkali qovurdoq", kaa: "Gósh hám kartoshkalı quwırdaq" } },
    { name: "Гуртик", category: "hot", desc: {
        ru: "Мясо с тестом и овощами", uz: "Go'sht, xamir va sabzavotlar", kaa: "Gósh, qamır hám palız ónimleri" } },
    { name: "Бешбармак", category: "hot", desc: {
        ru: "Мясо с домашней лапшой", uz: "Go'sht va uy lag'moni", kaa: "Gósh hám úy kesmesi" } },
    { name: "Бурак", category: "hot", desc: {
        ru: "Традиционное блюдо с начинкой", uz: "Ichi to'ldirilgan an'anaviy taom", kaa: "Ishi toltırılǵan dástúriy awqat" } },
    { name: "Люля-кебаб", category: "hot", desc: {
        ru: "Мясной фарш на шампуре", uz: "Sixdagi qiymali kabob", kaa: "Shıshtaǵı qıymalı kabob" } },
    { name: "Пельмени", category: "hot", desc: {
        ru: "Тесто с мясной начинкой", uz: "Go'shtli chuchvara", kaa: "Góshli shúshpara" } },
    { name: "Жареная рыба", category: "hot", desc: {
        ru: "С золотистой корочкой", uz: "Tillarang qobiqli", kaa: "Altın reńli qabıqlı" } },
    { name: "Жареная курица", category: "hot", desc: {
        ru: "Хрустящая курица", uz: "Qarsildoq tovuq", kaa: "Qıtırlaq tawıq" } },

    // ---------- Дастархан ----------
    { name: "Самса", category: "dastarkhan", desc: {
        ru: "Слоёная выпечка с мясом", uz: "Go'shtli qatlama pishiriq", kaa: "Góshli qatlama pisiriq" } },
    { name: "Беляши", category: "dastarkhan", desc: {
        ru: "Жареные пирожки с мясом", uz: "Go'shtli qovurilgan pirojki", kaa: "Góshli quwırılǵan pirojki" } },
    { name: "Баурсак", category: "dastarkhan", desc: {
        ru: "Пышные жареные пончики", uz: "Yumshoq qovurilgan bo'g'irsoq", kaa: "Jumsaq quwırılǵan bawırsaq" } },
    { name: "Нан", category: "dastarkhan", desc: {
        ru: "Свежие лепёшки", uz: "Yangi yopilgan non", kaa: "Jańa jabılǵan nan" } },
    { name: "Фрукты", category: "dastarkhan", desc: {
        ru: "Яблоки, хурма, виноград", uz: "Olma, xurmo, uzum", kaa: "Alma, xurma, júzim" } },
    { name: "Дыня и арбуз", category: "dastarkhan", desc: {
        ru: "Сладкие и сочные", uz: "Shirin va suvli", kaa: "Dushshı hám suwlı" } },
    { name: "Сладости", category: "dastarkhan", desc: {
        ru: "Шоколад, печенье и конфеты", uz: "Shokolad, pechenye va konfetlar", kaa: "Shokolad, pechenye hám konfetler" } },
    { name: "Торт", category: "dastarkhan", desc: {
        ru: "Праздничный торт", uz: "Bayram torti", kaa: "Bayram tortı" } },

    // ---------- Напитки ----------
    { name: "Кук чай", category: "drinks", desc: {
        ru: "Зелёный чай", uz: "Ko'k choy", kaa: "Kók shay" } },
    { name: "Кара чай", category: "drinks", desc: {
        ru: "Чёрный чай с молоком или без", uz: "Sutli yoki sutsiz qora choy", kaa: "Sútli yamasa sútsiz qara shay" } },
    { name: "Coca-Cola", category: "drinks", desc: {
        ru: "Газированный напиток", uz: "Gazli ichimlik", kaa: "Gazlı ishimlik" } },
    { name: "Fanta", category: "drinks", desc: {
        ru: "Апельсиновый газированный напиток", uz: "Apelsinli gazli ichimlik", kaa: "Apelsinli gazlı ishimlik" } },
    { name: "Sprite", category: "drinks", desc: {
        ru: "Лимонный газированный напиток", uz: "Limonli gazli ichimlik", kaa: "Limonlı gazlı ishimlik" } },
    { name: "Минеральная вода", category: "drinks", desc: {
        ru: "С газом и без газа", uz: "Gazli va gazsiz", kaa: "Gazlı hám gazsız" } },
    { name: "Сок", category: "drinks", desc: {
        ru: "Фруктовые соки", uz: "Meva sharbatlari", kaa: "Miywe shireleri" } }
];

// ---------- Отрисовка ----------

const filtersEl = document.getElementById("filters");
const menuEl = document.getElementById("menu");
let currentFilter = "all";

function renderFilters() {
    filtersEl.innerHTML = "";
    ["all", ...categories].forEach(cat => {
        const btn = document.createElement("button");
        btn.className = "filter-btn" + (cat === currentFilter ? " active" : "");
        btn.textContent = cat === "all" ? t("menu.all") : t("cat." + cat);
        btn.addEventListener("click", () => {
            currentFilter = cat;
            render();
            window.scrollTo({ top: document.querySelector(".menu-body").offsetTop - 140, behavior: "smooth" });
        });
        filtersEl.appendChild(btn);
    });
}

function renderMenu() {
    const lang = getLang();
    menuEl.innerHTML = "";

    const shown = currentFilter === "all" ? categories : [currentFilter];

    shown.forEach(cat => {
        const section = document.createElement("section");
        section.className = "menu-category";

        const title = document.createElement("h2");
        title.textContent = t("cat." + cat);
        section.appendChild(title);

        const ornament = document.createElement("div");
        ornament.className = "ornament";
        ornament.innerHTML = "<span></span>";
        section.appendChild(ornament);

        const list = document.createElement("div");
        list.className = "menu-items";

        dishes.filter(d => d.category === cat).forEach(dish => {
            const item = document.createElement("article");
            item.className = "menu-item";

            const name = document.createElement("h3");
            name.textContent = dish.name;

            const desc = document.createElement("p");
            desc.textContent = dish.desc[lang] || dish.desc.ru;

            item.append(name, desc);
            list.appendChild(item);
        });

        section.appendChild(list);
        menuEl.appendChild(section);
    });
}

function render() {
    renderFilters();
    renderMenu();
}

document.addEventListener("languagechange", render);
render();
