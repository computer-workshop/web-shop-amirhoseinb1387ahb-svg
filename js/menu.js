
const menuBtn = document.querySelector("#menu-toggle");
const navMain = document.querySelector("#main-nav");


const changeMenu = () => {
  navMain.classList.toggle("active");
};


menuBtn.addEventListener("click", changeMenu);