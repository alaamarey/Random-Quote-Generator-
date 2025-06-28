var quotes = [
  " “If you tell the truth, you don't have to remember anything.”  ",
  " “If you want to know what a man's like, take a good look at how he treats his inferiors, not his equals.”",
  " “In three words I can sum up everything I've learned about life: it goes on.”",
  " “Be the change that you wish to see in the world.”",
  " “You only live once, but if you do it right, once is enough.”",
  " “You know you're in love when you can't fall asleep because reality is finally better than your dreams.”",
  " “A room without books is like a body without a soul.”",
  " “Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”",
  " “So many books, so little time.”",
  " “Be yourself; everyone else is already taken.”",
];

function quoteGenerate() {
  var currentIndex = 0;
  do {
    var randomIndex = Math.floor(Math.random() * quotes.length);
  } while (randomIndex === currentIndex);
  {
    currentIndex = randomIndex;
  }
  document.getElementById("quote").innerHTML = quotes[randomIndex];
}
