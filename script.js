const btnEl = document.querySelector(".btn");
const iconEl = document.querySelector(".close-icon");
const trailercontEl = document.querySelector(".active")
btnEl.addEventListener("click", ()=>{
    trailercontEl.classList.remove("active")
});

iconEl.addEventListener("click", ()=>{
    trailercontEl.classList.add("active")
});