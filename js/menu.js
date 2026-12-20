// Свадебное меню.
// Названия блюд не переводятся. Короткие описания — на трёх языках.
// Чтобы добавить блюдо, скопируйте одну строку и поменяйте текст.
// Фото: поле image. Сейчас стоят бесплатные фото с Pexels и Wikimedia Commons (см. CREDITS.md).
// Чтобы поставить своё фото, положите файл в images/menu/ и укажите путь: image: "images/menu/plov.jpg"

const categories = ["salads", "assorti", "soups", "hot", "shashlik", "dastarkhan", "drinks", "alcohol"];

const dishes = [
    // ---------- Салаты ----------
    { name: "Цезарь", image: "https://images.pexels.com/photos/29935339/pexels-photo-29935339.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "salads", desc: {
        ru: "С курицей, сухариками, сыром и соусом", uz: "Tovuq, suxarik, pishloq va sous bilan", kaa: "Tawıq, suxarik, sır hám sous penen" } },
    { name: "Нежный", image: "https://images.pexels.com/photos/36929190/pexels-photo-36929190.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "salads", desc: {
        ru: "Лёгкий салат с овощами и яйцом", uz: "Sabzavot va tuxumli yengil salat", kaa: "Palız ónimleri hám máyekli jeńil salat" } },
    { name: "Гнездо", image: "https://images.pexels.com/photos/28618642/pexels-photo-28618642.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "salads", desc: {
        ru: "С куриной грудкой и хрустящим картофелем", uz: "Tovuq to'shi va qarsildoq kartoshka bilan", kaa: "Tawıq tósi hám qıtırlaq kartoshka penen" } },
    { name: "Испанский салат", image: "https://images.pexels.com/photos/17543142/pexels-photo-17543142.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "salads", desc: {
        ru: "Мясо, свежие овощи и паприка", uz: "Go'sht, yangi sabzavotlar va paprika", kaa: "Gósh, jańa palız ónimleri hám paprika" } },
    { name: "Китайский салат", image: "https://images.pexels.com/photos/35215472/pexels-photo-35215472.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "salads", desc: {
        ru: "Острый, с мясом и овощами", uz: "Achchiq, go'sht va sabzavotlar bilan", kaa: "Ashshı, gósh hám palız ónimleri menen" } },
    { name: "Тёщин язык", image: "https://images.pexels.com/photos/35572936/pexels-photo-35572936.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "salads", desc: {
        ru: "С говяжьим языком и сыром", uz: "Mol tili va pishloq bilan", kaa: "Sıyır tili hám sır penen" } },
    { name: "Оливье", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Olivier_salad.jpg/500px-Olivier_salad.jpg", category: "salads", desc: {
        ru: "Классический праздничный салат", uz: "Klassik bayram salati", kaa: "Klassikalıq bayram salatı" } },
    { name: "Французский салат", image: "https://images.pexels.com/photos/35007322/pexels-photo-35007322.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "salads", desc: {
        ru: "Слоёный салат с овощами", uz: "Sabzavotli qatlamli salat", kaa: "Palız ónimli qatlamlı salat" } },
    { name: "Винегрет", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Vinaigrette_salad.jpg/500px-Vinaigrette_salad.jpg", category: "salads", desc: {
        ru: "Свёкла и овощи с маслом", uz: "Lavlagi va sabzavotlar, yog' bilan", kaa: "Qızılsha hám palız ónimleri, may menen" } },
    { name: "Витаминка", image: "https://images.pexels.com/photos/30982899/pexels-photo-30982899.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "salads", desc: {
        ru: "Свёкла, яблоко, орехи и изюм", uz: "Lavlagi, olma, yong'oq va mayiz", kaa: "Qızılsha, alma, ǵoza hám miyiz" } },
    { name: "Хрустящий баклажан", image: "https://images.pexels.com/photos/13774720/pexels-photo-13774720.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "salads", desc: {
        ru: "В кисло-сладком соусе", uz: "Nordon-shirin sousda", kaa: "Qıshqıl-dushshı sousta" } },
    { name: "Капустный салат", image: "https://images.pexels.com/photos/7726007/pexels-photo-7726007.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "salads", desc: {
        ru: "Свежая капуста с овощами и зеленью", uz: "Yangi karam, sabzavot va ko'katlar", kaa: "Jańa kapusta, palız ónimleri hám kók" } },
    { name: "Свежий салат", image: "https://images.pexels.com/photos/30382433/pexels-photo-30382433.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "salads", desc: {
        ru: "Помидоры, огурцы и зелень", uz: "Pomidor, bodring va ko'katlar", kaa: "Pomidor, qıyar hám kók" } },

    // ---------- Ассорти ----------
    { name: "Мясное ассорти", image: "https://images.pexels.com/photos/28558644/pexels-photo-28558644.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "assorti", desc: {
        ru: "Колбасы, казы, язык, рулет и сыр", uz: "Kolbasalar, qazi, til, rulet va pishloq", kaa: "Kolbasalar, qazı, til, rulet hám sır" } },
    { name: "Маринованное ассорти", image: "https://images.pexels.com/photos/8909133/pexels-photo-8909133.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "assorti", desc: {
        ru: "Соленья, маринованные грибы и капуста", uz: "Tuzlamalar, marinadlangan qo'ziqorin va karam", kaa: "Duzlamalar, marinadlanǵan qozıqarın hám kapusta" } },

    { name: "Фруктовое ассорти", image: "https://images.pexels.com/photos/38843173/pexels-photo-38843173.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "assorti", desc: {
        ru: "Сезонные фрукты на большом блюде", uz: "Katta likopchada mavsumiy mevalar", kaa: "Úlken tabaqta máwsimlik miywe" } },

    // ---------- Супы ----------
    { name: "Нохат шорпа", image: "https://images.pexels.com/photos/17200447/pexels-photo-17200447.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "soups", desc: {
        ru: "Суп с нутом и мясом", uz: "No'xat va go'shtli sho'rva", kaa: "Noqat hám góshli sorpa" } },
    { name: "Мампар", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Beshbarmak1.jpg/500px-Beshbarmak1.jpg", category: "soups", desc: {
        ru: "Суп с мясом, овощами и тестом", uz: "Go'sht, sabzavot va xamirli sho'rva", kaa: "Gósh, palız ónimleri hám qamırlı sorpa" } },

    { name: "Мастава", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Mastava.jpg/500px-Mastava.jpg", category: "soups", desc: {
        ru: "Рисовый суп с мясом и овощами", uz: "Guruch, go'sht va sabzavotli sho'rva", kaa: "Gúrish, gósh hám palız ónimli sorpa" } },

    // ---------- Горячие блюда ----------
    { name: "Плов", image: "https://images.pexels.com/photos/32558904/pexels-photo-32558904.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "hot", desc: {
        ru: "Традиционный свадебный плов", uz: "An'anaviy to'y oshi", kaa: "Dástúriy toy palawı" } },
    { name: "Куырдак", image: "https://images.pexels.com/photos/15059694/pexels-photo-15059694.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "hot", desc: {
        ru: "Жаркое из мяса с картофелем", uz: "Go'sht va kartoshkali qovurdoq", kaa: "Gósh hám kartoshkalı quwırdaq" } },
    { name: "Гуртик", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Uzbek_Manti_(bright).jpg/500px-Uzbek_Manti_(bright).jpg", category: "hot", desc: {
        ru: "Мясо с тестом и овощами", uz: "Go'sht, xamir va sabzavotlar", kaa: "Gósh, qamır hám palız ónimleri" } },
    { name: "Бешбармак", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/%D0%91%D0%B5%D1%88%D0%B1%D0%B0%D1%80%D0%BC%D0%B0%D0%BA_%D0%B8%D0%B7_%D0%B3%D0%BE%D0%B2%D1%8F%D0%B4%D0%B8%D0%BD%D1%8B_01.jpg/500px-%D0%91%D0%B5%D1%88%D0%B1%D0%B0%D1%80%D0%BC%D0%B0%D0%BA_%D0%B8%D0%B7_%D0%B3%D0%BE%D0%B2%D1%8F%D0%B4%D0%B8%D0%BD%D1%8B_01.jpg", category: "hot", desc: {
        ru: "Мясо с домашней лапшой", uz: "Go'sht va uy lag'moni", kaa: "Gósh hám úy kesmesi" } },
    { name: "Бурак", image: "https://images.pexels.com/photos/17243554/pexels-photo-17243554.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "hot", desc: {
        ru: "Традиционное блюдо с начинкой", uz: "Ichi to'ldirilgan an'anaviy taom", kaa: "Ishi toltırılǵan dástúriy awqat" } },
    { name: "Пельмени", image: "https://images.pexels.com/photos/8601576/pexels-photo-8601576.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "hot", desc: {
        ru: "Тесто с мясной начинкой", uz: "Go'shtli chuchvara", kaa: "Góshli shúshpara" } },

    { name: "Голубцы", image: "https://images.pexels.com/photos/32604529/pexels-photo-32604529.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "hot", desc: {
        ru: "Капустные листья с мясом и рисом", uz: "Go'sht va guruchli karam barglari", kaa: "Gósh hám gúrishli kapusta japıraqları" } },

    // ---------- Шашлык ----------
    { name: "Шашлык из баранины", image: "https://images.pexels.com/photos/31748663/pexels-photo-31748663.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "shashlik", desc: {
        ru: "Сочная баранина на углях", uz: "Cho'g'da pishgan shirali qo'y go'shti", kaa: "Shoqta pisken shırınlı qoy góshi" } },
    { name: "Шашлык из говядины", image: "https://images.pexels.com/photos/37080228/pexels-photo-37080228.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "shashlik", desc: {
        ru: "Говядина на шампуре", uz: "Sixdagi mol go'shti", kaa: "Shıshtaǵı sıyır góshi" } },
    { name: "Куриный шашлык", image: "https://images.pexels.com/photos/39018443/pexels-photo-39018443.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "shashlik", desc: {
        ru: "Маринованная курица на углях", uz: "Cho'g'da pishgan marinadlangan tovuq", kaa: "Shoqta pisken marinadlanǵan tawıq" } },
    { name: "Шашлык из печени", image: "https://images.pexels.com/photos/29358857/pexels-photo-29358857.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "shashlik", desc: {
        ru: "Печень на шампуре", uz: "Sixdagi jigar", kaa: "Shıshtaǵı bawır" } },
    { name: "Люля-кебаб", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Lula_kebab.jpg/500px-Lula_kebab.jpg", category: "shashlik", desc: {
        ru: "Мясной фарш на шампуре", uz: "Sixdagi qiymali kabob", kaa: "Shıshtaǵı qıymalı kabob" } },

    // ---------- Дастархан ----------
    { name: "Самса", image: "https://images.pexels.com/photos/16260568/pexels-photo-16260568.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "dastarkhan", desc: {
        ru: "Слоёная выпечка с мясом", uz: "Go'shtli qatlama pishiriq", kaa: "Góshli qatlama pisiriq" } },
    { name: "Беляши", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Belyash.jpg/500px-Belyash.jpg", category: "dastarkhan", desc: {
        ru: "Жареные пирожки с мясом", uz: "Go'shtli qovurilgan pirojki", kaa: "Góshli quwırılǵan pirojki" } },
    { name: "Баурсак", image: "https://images.pexels.com/photos/13915068/pexels-photo-13915068.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "dastarkhan", desc: {
        ru: "Пышные жареные пончики", uz: "Yumshoq qovurilgan bo'g'irsoq", kaa: "Jumsaq quwırılǵan bawırsaq" } },
    { name: "Нан", image: "https://images.pexels.com/photos/20045238/pexels-photo-20045238.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "dastarkhan", desc: {
        ru: "Свежие лепёшки", uz: "Yangi yopilgan non", kaa: "Jańa jabılǵan nan" } },
    { name: "Дыня и арбуз", image: "https://images.pexels.com/photos/29112518/pexels-photo-29112518.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "dastarkhan", desc: {
        ru: "Сладкие и сочные", uz: "Shirin va suvli", kaa: "Dushshı hám suwlı" } },
    { name: "Торт", image: "https://images.pexels.com/photos/29040963/pexels-photo-29040963.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "dastarkhan", desc: {
        ru: "Праздничный торт", uz: "Bayram torti", kaa: "Bayram tortı" } },

    { name: "Жареная рыба", image: "https://images.pexels.com/photos/35267272/pexels-photo-35267272.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "dastarkhan", desc: {
        ru: "С золотистой корочкой", uz: "Tillarang qobiqli", kaa: "Altın reńli qabıqlı" } },
    { name: "Жареная курица", image: "https://images.pexels.com/photos/33101874/pexels-photo-33101874.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "dastarkhan", desc: {
        ru: "Хрустящая курица", uz: "Qarsildoq tovuq", kaa: "Qıtırlaq tawıq" } },
    { name: "Шоколад", image: "https://images.pexels.com/photos/30222474/pexels-photo-30222474.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "dastarkhan", desc: {
        ru: "Шоколадные конфеты и плитки", uz: "Shokoladli konfetlar", kaa: "Shokoladlı konfetler" } },
    { name: "Печенье", image: "https://images.pexels.com/photos/33650331/pexels-photo-33650331.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "dastarkhan", desc: {
        ru: "Домашнее печенье к чаю", uz: "Choy uchun uy pechenyesi", kaa: "Shay ushın úy pechenyesi" } },
    { name: "Финики", image: "https://images.pexels.com/photos/20520971/pexels-photo-20520971.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "dastarkhan", desc: {
        ru: "Сладкие финики", uz: "Shirin xurmo", kaa: "Dushshı xurma" } },
    { name: "Виноград", image: "https://images.pexels.com/photos/5644863/pexels-photo-5644863.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "dastarkhan", desc: {
        ru: "Свежий виноград", uz: "Yangi uzum", kaa: "Jańa júzim" } },

    // ---------- Напитки ----------
    { name: "Кук чай", image: "https://images.pexels.com/photos/4390022/pexels-photo-4390022.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "drinks", desc: {
        ru: "Зелёный чай", uz: "Ko'k choy", kaa: "Kók shay" } },
    { name: "Кара чай", image: "https://images.pexels.com/photos/7565516/pexels-photo-7565516.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "drinks", desc: {
        ru: "Чёрный чай с молоком или без", uz: "Sutli yoki sutsiz qora choy", kaa: "Sútli yamasa sútsiz qara shay" } },
    { name: "Coca-Cola", image: "https://images.pexels.com/photos/4113657/pexels-photo-4113657.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "drinks", desc: {
        ru: "Газированный напиток", uz: "Gazli ichimlik", kaa: "Gazlı ishimlik" } },
    { name: "Fanta", image: "https://images.pexels.com/photos/26791665/pexels-photo-26791665.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "drinks", desc: {
        ru: "Апельсиновый газированный напиток", uz: "Apelsinli gazli ichimlik", kaa: "Apelsinli gazlı ishimlik" } },
    { name: "Sprite", image: "https://images.pexels.com/photos/31407516/pexels-photo-31407516.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "drinks", desc: {
        ru: "Лимонный газированный напиток", uz: "Limonli gazli ichimlik", kaa: "Limonlı gazlı ishimlik" } },
    { name: "Минеральная вода", image: "https://images.pexels.com/photos/6715989/pexels-photo-6715989.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "drinks", desc: {
        ru: "С газом и без газа", uz: "Gazli va gazsiz", kaa: "Gazlı hám gazsız" } },
    { name: "Сок апельсиновый", image: "https://images.pexels.com/photos/11009212/pexels-photo-11009212.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "drinks", desc: {
        ru: "Сок в коробке", uz: "Qutidagi sharbat", kaa: "Qutıdaǵı shire" } },
    { name: "Сок яблочный", image: "https://images.pexels.com/photos/27119208/pexels-photo-27119208.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "drinks", desc: {
        ru: "Сок в коробке", uz: "Qutidagi sharbat", kaa: "Qutıdaǵı shire" } },
    { name: "Сок персиковый", image: "https://images.pexels.com/photos/17525269/pexels-photo-17525269.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "drinks", desc: {
        ru: "Сок в коробке", uz: "Qutidagi sharbat", kaa: "Qutıdaǵı shire" } },
    { name: "Сок мультифрукт", image: "https://images.pexels.com/photos/18071816/pexels-photo-18071816.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "drinks", desc: {
        ru: "Сок в коробке", uz: "Qutidagi sharbat", kaa: "Qutıdaǵı shire" } },

    // ---------- Спиртные напитки ----------
    { name: "Водка", image: "https://images.pexels.com/photos/4167425/pexels-photo-4167425.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "alcohol", desc: {
        ru: "Охлаждённая водка", uz: "Sovutilgan aroq", kaa: "Salqınlatılǵan araq" } },
    { name: "Шампанское", image: "https://images.pexels.com/photos/5870786/pexels-photo-5870786.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "alcohol", desc: {
        ru: "Для праздничного тоста", uz: "Bayram qadahi uchun", kaa: "Bayram qádehi ushın" } },
    { name: "Вино", image: "https://images.pexels.com/photos/13027857/pexels-photo-13027857.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "alcohol", desc: {
        ru: "Красное и белое", uz: "Qizil va oq", kaa: "Qızıl hám aq" } },
    { name: "Коньяк", image: "https://images.pexels.com/photos/8145710/pexels-photo-8145710.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&fit=crop", category: "alcohol", desc: {
        ru: "Выдержанный коньяк", uz: "Qarigan konyak", kaa: "Qartayǵan konyak" } },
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

            const photo = document.createElement("div");
            photo.className = "menu-photo";
            if (dish.image) {
                const img = document.createElement("img");
                img.src = dish.image;
                img.alt = dish.name;
                img.loading = "lazy";
                img.onerror = () => img.remove();
                photo.appendChild(img);
            }

            const body = document.createElement("div");
            body.className = "menu-text";

            const name = document.createElement("h3");
            name.textContent = dish.name;

            const desc = document.createElement("p");
            desc.textContent = dish.desc[lang] || dish.desc.ru;

            body.append(name, desc);
            item.append(photo, body);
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
