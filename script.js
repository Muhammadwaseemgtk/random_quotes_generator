// variables
const quote = document.querySelector("h1")
const button = document.querySelector("button")
const quotes_storage = [
    "The best and most beautiful things in the world cannot be seen or even touched—they must be felt with the heart.",
    "There is beauty in everything, even in silence and darkness.",
    "For beautiful eyes, look for the good in others; for beautiful lips, speak only words of kindness.",
    "Everything has beauty, but not everyone can see.",
    "There is nothing more beautiful than seeing a person being themselves."
]


// logic 
const generateQuote = () => {
    let randomIndex = Math.floor(Math.random() * quotes_storage.length)
    console.log(randomIndex)
    quote.innerHTML = quotes_storage[randomIndex]
}

// event listeners 
button.addEventListener("click", generateQuote)