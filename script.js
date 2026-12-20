
const dishes = [

    // =========================
    // САЛАТЫ
    // =========================

    {
        name: "Цезарь",
        category: "salads",
        description: "Курица, салат, сыр, сухарики и соус Цезарь",
        image: "https://uibfoods.com/cdn/shop/files/chicken-cesar-salad-with-croutons.png?v=1772763331&width=900"
    },

    {
        name: "Нежный",
        category: "salads",
        description: "Огурец, яйцо, колбаса, помидор, кукуруза, картофель и майонез",
        image: "https://img.povar.ru/mobile/6d/6c/e2/42/salat_vkusnyashka-50645.jpg"
    },

    {
        name: "Гнездо",
        category: "salads",
        description: "Айсберг, огурец, куриная грудка, яйцо, майонез, горошек, кукуруза, картофель и семечковое масло",
        image: "https://static.insales-cdn.com/images/products/1/3416/952020312/import_files_37_37fab9c4027f11eb80c4ac1f6bba4f3f_3bed9134c2ab11efbcad581122c6e6bc.jpg"
    },

    {
        name: "Испанский салат",
        category: "salads",
        description: "Огурец, помидор, мясо, красный перец, красный лук, чили, листья салата, укроп и паприка",
        image: "https://images.wcdn.co.il/f_auto%2Cq_auto%2Cw_1200%2Ct_54/3/6/2/1/3621140-46.jpg"
    },

    {
        name: "Китайский салат",
        category: "salads",
        description: "Огурец, мясо, помидор, красный перец, чеснок, кимчи, кинза, аджика и соевый соус",
        image: "https://cdn.food.ru/unsigned/fit/640/480/ce/0/czM6Ly9tZWRpYS9waWN0dXJlcy8yMDI1MDcxMi9VWTNDUmYuanBlZw.jpg"
    },

    {
        name: "Тёшеный язык",
        category: "salads",
        description: "Картофель, варёная колбаса, горошек, сыр, помидор, майонез, солёный огурец и говяжий язык",
        image: "https://fissman.ru/upload/iblock/51d/cosv9mhmsn5eefkr12s2lxnlw7uxh7io/salat_s_yazykom.png"
    },

    {
        name: "Салат из капусты",
        category: "salads",
        description: "Капуста, морковь, помидор, огурец, чеснок, укроп, петрушка, кинза, уксус и острый перец",
        image: "https://images.news.ru/2026/05/18/JsAq6RElKp1ORkik2iQS7RZnIvWEGtIkI2REyMln_780.png"
    },

    {
        
    name: "Винегрет",
    category: "salads",
    description: "Свёкла, морковь, картофель, солёные огурцы, зелёный горошек, семечковое масло, укроп и кинза",
    image: "./vinegret.png"

},
{
    name: "Французский салат",
    category: "salads",
    description: "Капуста, огурец, морковь, свёкла, колбаса, майонез, кукуруза, зелёный горошек, картофель, яйцо и семечковое масло",
    image: "./images/french-salad.png"
},
{
    name: "Маринованное ассорти",
    category: "salads",
    description: "Грузинская капуста, солёные огурцы, солёные помидоры, маринованные грибы и лимон",
    image: "./images/assorti-1.png"
},
{
    name: "Мясное ассорти",
    category: "salads",
    description: "Копчёная колбаса, варёная колбаса, сыр, жареная курица KFC, рыба, листья салата и говяжий язык",
    image: "./images/assorti-2.png"
},
    


    // =========================
    // ГОРЯЧИЕ БЛЮДА
    // =========================

    {
        name: "Плов",
        category: "hot",
        description: "Традиционный узбекский плов",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600"
    },

    {
        name: "Самса",
        category: "hot",
        description: "Слоёная выпечка с мясной начинкой",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600"
    },

    {
        name: "Жареная рыба",
        category: "hot",
        description: "Рыба, обжаренная до золотистой корочки",
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600"
    },

    {
        name: "Беляши",
        category: "hot",
        description: "Жареная выпечка с мясной начинкой",
        image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=600"
    },

    {
        name: "KFC",
        category: "hot",
        description: "Хрустящая жареная курица",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600"
    },

    {
        name: "Бешбармак",
        category: "hot",
        description: "Традиционное блюдо с мясом и тестом",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600"
    },

    {
        name: "Бурак",
        category: "hot",
        description: "Традиционное блюдо с начинкой",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600"
    },

    {
        name: "Люля-кебаб",
        category: "hot",
        description: "Мясной фарш на шампуре",
        image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=600"
    },

    {
        name: "Мампар",
        category: "hot",
        description: "Суп с мясом, овощами и кусочками теста",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600"
    },

    {
        name: "Пельмени",
        category: "hot",
        description: "Тесто с мясной начинкой",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600"
    },

    {
        name: "Суп с нутом",
        category: "hot",
        description: "Сытный суп с нутом и мясом",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600"
    },


    // =========================
    // НАПИТКИ
    // =========================

    {
        name: "Coca-Cola",
        category: "drinks",
        description: "Газированный напиток, пластиковая бутылка 1,5 л",
        image: "https://api.lochin.uz/media/file/image/2021-08/f002d73e-0d22-4c7e-87f6-5ce8b337735b.jpg.500x500_q85_crop-scale.jpg"
    },

    {
        name: "Sprite",
        category: "drinks",
        description: "Освежающий газированный напиток",
        image: "https://images.cdn.europe-west1.gcp.commercetools.com/723b2575-66c7-4d92-ae49-82bf1d168d26/00-770206-2045040638-Vqcr8KBT.jpg"
    },

    {
        name: "Fanta",
        category: "drinks",
        description: "Апельсиновый газированный напиток",
        image: "https://asdagroceries.scene7.com/is/image/asdagroceries/5449000052926"
    },

    {
        name: "Hydrolife",
        category: "drinks",
        description: "Вода",
        image: "https://yastatic.net/avatars/get-grocery-goods/2750890/7fd20eed-3655-4901-b59f-90dae5404e0b/500x500-orig"
    },

    {
        name: "Hydrolife газированная",
        category: "drinks",
        description: "Газированная вода",
        image: "https://yastatic.net/avatars/get-grocery-goods/2750890/7fd20eed-3655-4901-b59f-90dae5404e0b/500x500-orig"
    },

    {
        name: "Сочная Долина",
        category: "drinks",
        description: "Фруктовый сок в упаковке",
        image: "https://yastatic.net/avatars/get-grocery-goods/2783132/daf23907-5e53-4739-9c78-ec1d4331bc32/500x500-orig"
    },

    {
        name: "Фруктовый сок",
        category: "drinks",
        description: "Ассорти фруктовых соков в упаковке",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600"
    }

];


// =========================
// ОТОБРАЖЕНИЕ МЕНЮ
// =========================

const menuList = document.getElementById("menu-list");

function showDishes(category = "all") {

    menuList.innerHTML = "";

    const filteredDishes = category === "all"
        ? dishes
        : dishes.filter(dish => dish.category === category);

    filteredDishes.forEach(dish => {

        const card = document.createElement("div");

        card.className = "food-card";

        const imageClass = dish.category === "drinks"
            ? "drink-image"
            : "food-image";

        card.innerHTML = `
            <img
                class="${imageClass}"
                src="${dish.image}"
                alt="${dish.name}"
                loading="lazy"
            >

            <div class="food-info">
                <h3>${dish.name}</h3>
                <p>${dish.description}</p>
            </div>
        `;

        menuList.appendChild(card);

    });

}


// =========================
// ПЕРЕКЛЮЧЕНИЕ КАТЕГОРИЙ
// =========================

const buttons = document.querySelectorAll(".category-btn");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        buttons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        showDishes(button.dataset.category);

    });

});


// =========================
// ЗАПУСК САЙТА
// =========================

showDishes();
