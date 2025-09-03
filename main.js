const titleEl = document.getElementById("title")
const priceEl = document.getElementById("price")
const amountEl = document.getElementById("amount")
const description = document.getElementById("description")
const form = document.getElementById("form_wrapper")
const productsWrapper = document.getElementById("productsWrapper")

const products = []

form.addEventListener("submit", (e) => {
    e.preventDefault()

    const titleValue = titleEl.value
    const priceValue = priceEl.value
    const amountValue = amountEl.value
    const descriptionValue = description.value
    products.push({
        title: titleValue,
        price: priceValue,
        amount: amountValue,
        description: descriptionValue
    })
    console.log(products)
    productsWrapper.innerHTML  = ""
    products.forEach((product) => {
         productsWrapper.innerHTML  +=
    `
    <div class="card_wrapper">
    <img src="./assets/1.jpg" alt="NOT FOUND">
    <p>TITLE:${product.title}</p>
    <strong>PRICE:${product.price} USD </strong>
    <p>AMOUNT:${product.amount}</p>
    <p>DESCRIPTION:${product.description}</p>
    </div>
    `})
})
