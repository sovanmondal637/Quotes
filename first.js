// The array of quotes (stays the same)
const quotes = [
  "The only way to do great work is to love what you do.",
  "The future belongs to those who believe in the beauty of their dreams.",
  "Life is what happens when you're busy making other plans.",
  "Get busy living or get busy dying.",
  "You only live once, but if you do it right, once is enough.",
  "In three words I can sum up everything I've learned about life: it goes on.",
  "To live is the rarest thing in the world. Most people exist, that is all.",
  "The purpose of our lives is to be happy.",
  "Success is not final, failure is not fatal: it is the courage to continue that counts.",
  "The road to success and the road to failure are almost exactly the same.",
  "Do not judge me by my success, judge me by how many times I fell down and got back up again.",
  "The unexamined life is not worth living.",
  "Knowledge is power.",
  "An investment in knowledge pays the best interest.",
  "The only true wisdom is in knowing you know nothing.",
  "It is not the strongest of the species that survive, nor the most intelligent, but the one most responsive to change.",
  "The best time to plant a tree was 20 years ago. The second best time is now.",
  "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
  "What you get by achieving your goals is not as important as what you become by achieving your goals.",
  "Strive not to be a success, but rather to be of value."
];

// // --- Suggestion ---
// // Find these elements once when the script loads
// const button = document.querySelector("button");
// const text = document.querySelector(".q"); 

// // --- End Suggestion ---

// button.addEventListener('click', () => {
//   // Now you don't need to find ".q" inside here

//   // 1. Generate a random index number
//   const randomIndex = Math.floor(Math.random() * quotes.length);

//   // 2. Use that random index to get a quote from the array
//   const randomQuote = quotes[randomIndex];

//   // 3. Set the text content to the random quote
//   text.textContent = randomQuote;
// });

// *********************************************************************************


const button = document.querySelector("button");
const text = document.querySelector(".q");

button.addEventListener("click", ()=>{
  const alt = quotes[Math.floor(Math.random()*20)];
  text.textContent=alt;
})