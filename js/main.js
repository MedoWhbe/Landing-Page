let img = document.querySelector(".img");
let container = document.querySelector(".container");
let allPhones = document.querySelectorAll(".icons img");
let arrayPhones = Array.from(allPhones);
arrayPhones.forEach((phone) => {
  phone.onclick = function () {
    img.src = phone.src;
    container.style.background = phone.dataset.color;
  };
});
