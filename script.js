const convertButton = document.querySelector(".convet-button")
const currencySelect = document.querySelector(".currency-select")


convertButton.addEventListener("click", convertValues)
function convertValues() {
    const inputCurrencyValue = document.querySelector(".input-currency").value
    const currencyValueConvert = document.querySelector(".currency-value-to-convert")
    const currencyValueTed = document.querySelector(".currency-value")

    console.log(currencySelect.value)
    const dolarToday = 5.43  // com relação ao real
    const euroToday = 6.36  // com relação ao real

    if (currencySelect.value == "dolar") {
        currencyValueTed.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputCurrencyValue / dolarToday)
    }
    if (currencySelect.value == "euro") {
        currencyValueTed.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputCurrencyValue / euroToday)
    }

    currencyValueConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputCurrencyValue)
}


currencySelect.addEventListener("change", changeCurrency)
function changeCurrency() {
    const currencyName = document.querySelector("#currency-name")
    const imgValue = document.querySelector(".img-value")

    if(currencySelect.value == "dolar"){
        currencyName.innerHTML = "Dólar americano"
        imgValue.src = "assets/dolar.png"

    }
    if (currencySelect.value == "euro"){
        currencyName.innerHTML = "Euro"
        imgValue.src = "assets/euro.png"
    }

    convertValues()
}
