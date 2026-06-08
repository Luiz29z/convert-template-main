// Price
const USD = 4.86
const EUR = 5.32
const GBP = 6.21

const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")

// Manipulate the input value to accept only numbers.
amount.addEventListener("input", () => {
  const hasCharactersRegex = /\D+/g
  amount.value = amount.value.replace(hasCharactersRegex, "")
})

form.onsubmit = (event) => {
  event.preventDefault()

  switch (currency.value) {
    case "USD":
      convertCurrency(amount.value, USD, "US$")
      break
    case "EUR":
      convertCurrency(amount.value, EUR, "€")
      break
    case "GBP":
      convertCurrency(amount.value, GBP, "£")
      break
  }
}

function convertCurrency(amount, price, symbol) { 
  try {
    description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`

    // Calculate the total
    let total = amount * price
    
    if(isNaN(total)){
      return alert("Digite o valor corretamente para converter.")
    }

    // Format total value
    total = formatCurrencyBRL(total).replace("R$","")

    // Display total result
    result.textContent = `${total} Reais`

    footer.classList.add("show-result")
  } catch (error) {
    footer.classList.remove("show-result")
    alert("Erro ao converter moeda")
  }
}

// Format the currency as Brazilian Real.
function formatCurrencyBRL(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  })
}

