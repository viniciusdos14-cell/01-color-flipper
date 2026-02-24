const colors = ["green", "red", "rgba(133,122,200)", "#f15025"];

const btn = document.getelementById("btn"); 
const color = document.querySelector(".color");


btn.addEventListener("click", function() {
  const randomNumber = getRandomNumber();
  

  document.body.style.backgroundColor = colors[randomNumber];
    color.textContent = colors[randomNumber];
})

function getRandomColor() {
  return Math.floor(Math.random() * colors.length);
}


