

const input = document.querySelector(".input-text")

const add = document.querySelector(".add")
const remove = document.querySelector(".delete")
const deletel = document.querySelector(".delete-list")
const ul = document.querySelector(".ul")


add.addEventListener("click", (e) => {
    e.preventDefault();
    const data = input.value;
    console.log(data);
    const newel = document.createElement("li");
    const newelt = data;
    newel.textContent = newelt;
    const red = Math.floor(Math.random() * 225)
    const blue = Math.floor(Math.random() * 225)
    const green = Math.floor(Math.random() * 225)
    console.log(green)
    newel.style.backgroundColor = `rgb(${red},${blue},${green})`
    newel.style.color = "black"
    ul.append(newel);
    input.value = "";
})
remove.addEventListener("click", () => {
    input.value = ""
})
deletel.addEventListener("click", () => {
    ul.innerHTML = ""
})