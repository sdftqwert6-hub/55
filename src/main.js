import "./style.css";

const btn = document.getElementById("btn");
const message = document.getElementById("message");
let count = 0;

btn.addEventListener("click", () => {
    count++;
    message.textContent = `Кнопка нажата раз: ${count}`;
});
const userName = "Алия";
console.log(userName);