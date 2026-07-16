let cart = JSON.parse(localStorage.getItem("card")) || [];
const cartContainer = document.querySelector(".cartContainer")
console.log(cart)
showAddCart()
function showAddCart() {
    if (cart.length === 0) {
        const nothing = document.createElement("p")
        nothing.textContent = "No Item is been add to the cart"
        cartContainer.append(nothing)
    } else {
        cart.forEach(element => {
            const cartCard = document.createElement("div")
            cartCard.classList.add("cartCard")
            const productimg = document.createElement("img")
            productimg.src = element.thumbnail
            const productName = document.createElement("p")
            productName.textContent = element.title
            const productPrice = document.createElement("p")
            productPrice.textContent = element.price
            const rating = document.createElement("p")
            rating.textContent = element.rating
            const brand = document.createElement("p")
            brand.textContent = element.brand
            const deletebtn = document.createElement("button")
            deletebtn.textContent = "Delete"
            cartCard.append(productimg, productName, productPrice, rating, brand, deletebtn)
            cartContainer.append(cartCard)
        });

    }
}