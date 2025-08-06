const quotes = [
  { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
  { text: "In the end, we will remember not the words of our enemies…", author: "Martin Luther King Jr." },
  { text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" }
];

function getRandomQuote() {
  const i = Math.floor(Math.random() * quotes.length);
  return quotes[i];
}
function displayQuotes() {
    const q=getRandomQuote();
    document.getElementById("quote").textContent=`"${q.text}"`;
    document.getElementById("author").textContent=`_${q.author}`;
}
document.getElementById("new-quote").addEventListener("click",displayQuotes);
displayQuotes();