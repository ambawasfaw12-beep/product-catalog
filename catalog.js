const cardContainer = document.querySelector(".cardContainer")
const drawerSlid = document.querySelector(".drawer-slid")
const drawerOverlay = document.querySelector(".overlay")
const closeDrawer = document.querySelector(".close-drawer")
const searchBtn = document.querySelector(".search-btn")
const searchInput = document.getElementById("searchInput")
const sortProduct = document.getElementById("sortProduct")
const cartCount = document.getElementById("cartcout")
const liveSearchDrawer = document.querySelector(".liveSearchDrawer")
const liveSearchDrawerOverlay = document.querySelector(".liveSearchDrawerOverlay")
const allCategory = document.getElementById("allCategory")
const beauty = document.getElementById("beauty")
const laptops = document.getElementById("laptops")
const smartPhone = document.getElementById("smartPhone")
const tablets = document.getElementById("tablets")
const cartBox = document.querySelector(".cart-box")
const pagination = document.querySelector(".pagination")
const startcad = document.getElementById("start")
const endcard = document.getElementById("end")

const productsPerPage = 10
let currentPage = 1

const favorited = document.getElementById("favorited")
const ProductDetails = document.querySelector(".Product-details")
let productDatas

fromServer()
updateCartCount()
showFvoritedCount()
async function fromServer() {
    const response = await fetch("https://dummyjson.com/products?limit=100")
    const data = await response.json()
    const products = data.products
    productDatas = products
    displayProducts(products)
}

cartBox.addEventListener("click", () => {

})

allCategory.addEventListener("click", () => {
    displayProducts(productDatas)
})

beauty.addEventListener("click", () => {
    const beautyItems = productDatas.filter(productData => {
        return productData.category === "beauty"
    })

    displayProducts(beautyItems)

})

smartPhone.addEventListener("click", () => {
    const smartPhoneItems = productDatas.filter(productData => {
        return productData.category === "smartphones"
    })
    displayProducts(smartPhoneItems)
})

laptops.addEventListener("click", () => {
    const laptopsItems = productDatas.filter(productData => {
        return productData.category === "laptops"
    })
    displayProducts(laptopsItems)
})

tablets.addEventListener("click", () => {
    const tabletsItems = productDatas.filter(productData => {
        return productData.category === "tablets"
    })
    displayProducts(tabletsItems)
})

sortProduct.addEventListener("change", event => {
    let value = event.target.value
    if (value === "1to100") {
        baseOnPriceIncresing()
    } else if (value === "100to1") {
        baseOnPricedecrsing()
    } else if (value === "ratingHtoL") {
        baseOnRatingHighToLow()
    } else if (value === "ratingLtoH") {
        baseOnRatingLowToHigh()
    } else if (value === "az") {
        sortAtoZ()
    } else if (value === "za") {
        sortZtoA()
    }
})

function baseOnPriceIncresing() {
    productDatas.sort((a, b) => a.price - b.price);
    displayProducts(productDatas);
}

function baseOnPricedecrsing() {
    productDatas.sort((a, b) => b.price - a.price);
    displayProducts(productDatas);
}

function baseOnRatingHighToLow() {
    productDatas.sort((a, b) => b.rating - a.rating);
    displayProducts(productDatas);
}

function baseOnRatingLowToHigh() {
    productDatas.sort((a, b) => a.rating - b.rating);
    displayProducts(productDatas);
}

function sortAtoZ() {
    productDatas.sort((a, b) => a.title.localeCompare(b.title))
    displayProducts(productDatas)
}

function sortZtoA() {
    productDatas.sort((a, b) => b.title.localeCompare(a.title))
    displayProducts(productDatas)
}

searchInput.addEventListener("input", () => {
    const inputValue = searchInput.value.trim().toLowerCase()
    liveSearchDrawer.classList.add("open")

    if (inputValue === "") {
        liveSearchDrawer.textContent = "";
        liveSearchDrawer.classList.remove("open");
        return;
    }

    const shearchedInputItem = productDatas.filter(productData => {
        let productTitles = productData.title
        productTitles = productTitles.toLowerCase()
        return productTitles.startsWith(inputValue)
    })

    liveSearchDrawer.textContent = ""
    shearchedInputItem.forEach(shearchedInput => {
        const searchItembox = document.createElement("div")
        searchItembox.classList.add("searchItembox")
        const searchItemPicture = document.createElement("img")
        searchItemPicture.classList.add("searchItemPicture")
        const searchItemName = document.createElement("p")
        searchItemPicture.src = shearchedInput.thumbnail
        searchItemName.textContent = shearchedInput.title
        searchItembox.append(searchItemPicture, searchItemName)
        liveSearchDrawer.append(searchItembox)
    })
})

searchInput.addEventListener("click", () => {
    openSearchOverlay()
})

function openSearchOverlay() {
    liveSearchDrawerOverlay.classList.add("open")
}

function closeSearchDrawer() {
    liveSearchDrawer.classList.remove("open")
    liveSearchDrawerOverlay.classList.remove("open")
}

function addDrawer() {
    drawerSlid.classList.add("open")
    drawerOverlay.classList.add("open")
}

function removeDrawer() {
    drawerSlid.classList.remove("open")
    drawerOverlay.classList.remove("open")
}

function displayProducts(products) {
    cardContainer.textContent = ""

    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;

    const paginatedProducts = products.slice(startIndex, endIndex);
    startcad.textContent = startIndex 
    endcard.textContent = endIndex

    if (products.length === 0) {
        const message = document.createElement("p")
        message.textContent = "No products found."
        cardContainer.append(message)
        return
    }

    paginatedProducts.forEach(product => {
        const card = createcard(product)
        cardContainer.append(card)
    });
    createPagination(products);
}

function createPagination(products) {
    pagination.textContent = "";

    const totalPages = Math.ceil(products.length / productsPerPage);

    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = document.createElement("button");
      

        pageBtn.textContent = i;

        if (i === currentPage) {
            pageBtn.classList.add("active-page");
        }

        pageBtn.addEventListener("click", () => {
            currentPage = i;

            displayProducts(productDatas);
        });
  pageBtn.classList.add("pageBtn")
        pagination.append(pageBtn);
    }
}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("card")) || [];
    cartCount.textContent = cart.length;
}

function showFvoritedCount() {
    let count = JSON.parse(localStorage.getItem("count")) || []
    favorited.textContent = count.length
}

function createcard(items) {
    const card = document.createElement("div")
    const favor = document.createElement("button")
    const favorPicture = document.createElement("img")
    const productPicture = document.createElement("img")
    favorPicture.src = "favorite_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg"
    const productName = document.createElement("p")
    const productPrice = document.createElement("p")
    const rating = document.createElement("p")
    const brand = document.createElement("p")
    const type = document.createElement("p")
    const available = document.createElement("p")
    const addToCartBtn = document.createElement("button");
    addToCartBtn.textContent = "Add to Cart";
    addToCartBtn.classList.add("add-cart-btn");

    addToCartBtn.addEventListener("click", event => {
        event.stopPropagation()

        const confirmation = document.createElement("p")
        confirmation.textContent = "Added To Cart"
        confirmation.classList.add("confirmation")
        card.append(confirmation)
        let addToCart = JSON.parse(localStorage.getItem("card")) || []
        addToCart.push(items)
        localStorage.setItem("card", JSON.stringify(addToCart))

        updateCartCount()
    })

    productPicture.src = items.thumbnail
    productPicture.classList.add("thumbnail")
    favor.classList.add("favo-btn")
    const favorites = JSON.parse(localStorage.getItem("count")) || [];

    const exists = favorites.find(item => item.id === items.id);

    if (exists) {
        favorPicture.src = "favorite.png";
        favorPicture.classList.add("imageSize");
        favor.classList.add("clickedFavor");
    }
    favor.addEventListener("click", (event) => {
        event.stopPropagation();

        let favorites = JSON.parse(localStorage.getItem("count")) || [];

        const exists = favorites.find(item => item.id === items.id);

        if (exists) {
            favorPicture.src = "favorite_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";
            favor.classList.remove("clickedFavor");
        } else {
            favorPicture.src = "favorite.png";
            favorPicture.classList.add("imageSize");
            favor.classList.add("clickedFavor");
        }

        favorCouterSave(items);
    });
    productName.textContent = items.title
    productName.classList.add("name")
    productPrice.textContent = `$${items.price.toFixed(2)}`
    productPrice.classList.add("prices")
    rating.textContent = `${generaterating(items.rating)} ${items.rating}`
    brand.textContent = items.brand
    type.textContent = items.category
    available.textContent = items.availabilityStatus
    available.classList.add("quntity")

    card.addEventListener("click", () => {
        addDrawer()
        ProductDetailCard(items)
    })

    favor.append(favorPicture)
    card.append(productPicture,
        productName,
        productPrice,
        rating,
        favor,
        brand,
        type,
        available,
        addToCartBtn)
    card.classList.add("card")
    return card
}

function favorCouterSave(product) {
    let favorites = JSON.parse(localStorage.getItem("count")) || []

    const exists = favorites.find(item => item.id === product.id)

    if (exists) {
        favorites = favorites.filter(item => item.id !== product.id)
    } else {
        favorites.push(product)
    }

    localStorage.setItem("count", JSON.stringify(favorites))

    showFvoritedCount();
}

function generaterating(rates) {
    const rate = Math.round(rates)
    if (rate === 1) {
        return "⭐☆☆☆☆"
    }
    else if (rate === 2) {
        return "⭐⭐☆☆☆"
    } else if (rate === 3) {
        return "⭐⭐⭐☆☆"
    } else if (rate === 4) {
        return "⭐⭐⭐⭐☆"
    } else if (rate === 5) {
        return "⭐⭐⭐⭐⭐"
    }
}

function ProductDetailCard(datas) {
    ProductDetails.textContent = "";

    const productimg = document.createElement("img");
    productimg.src = datas.thumbnail;
    productimg.classList.add("thumbnail");

    const title = document.createElement("p");
    title.textContent = datas.title;
    title.classList.add("detail-title");

    const ratingReviews = document.createElement("p");
    const reviews = datas.reviews || [];
    ratingReviews.textContent = `${generaterating(datas.rating)} ${datas.rating} (${reviews.length} reviews)`;

    const discountedPrice = document.createElement("p");
    const discountPercentage = datas.discountPercentage;
    const priceWithDiscount = datas.price - (datas.price * discountPercentage / 100);
    discountedPrice.textContent = `$${priceWithDiscount.toFixed(2)} $${datas.price.toFixed(2)} %${discountPercentage} OFF`;

    const brandOfItem = document.createElement("p");
    brandOfItem.textContent = `Brand: ${datas.brand || "N/A"}`;

    const category = document.createElement("p");
    category.textContent = `Category: ${datas.category}`;

    const presence = document.createElement("p");
    presence.textContent = `Availability: ${datas.availabilityStatus} (${datas.stock} items)`;

    const descriptionHeading = document.createElement("p");
    descriptionHeading.textContent = "Description";
    descriptionHeading.classList.add("section-heading");

    const descriptionContent = document.createElement("p");
    descriptionContent.textContent = datas.description;
    descriptionContent.classList.add("description-text");

    const dimensions = datas.dimensions || { height: 0, width: 0, depth: 0 };
    const specificationHeader = document.createElement("p");
    specificationHeader.textContent = "Specifications";
    specificationHeader.classList.add("section-heading");

    const specificationbox = document.createElement("div");
    const weight = document.createElement("p");
    weight.textContent = `Weight: ${datas.weight} g`;
    const dimension = document.createElement("p");
    dimension.textContent = `Dimensions: ${dimensions.height}cm X ${dimensions.width}cm X ${dimensions.depth}cm`;
    specificationbox.append(dimension, weight);

    const addBtn = document.createElement("button");
    addBtn.textContent = "Add to Favorites";

    ProductDetails.append(
        productimg,
        title,
        ratingReviews,
        discountedPrice,
        brandOfItem,
        category,
        presence,
        descriptionHeading,
        descriptionContent,
        specificationHeader,
        specificationbox,
        addBtn
    );
}