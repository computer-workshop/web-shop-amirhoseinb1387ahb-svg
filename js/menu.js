
const menuBtn = document.querySelector("#toggle-menu");
const navMain = document.querySelector("#nav-main");


const changeMenu = () => {
  navMain.classList.toggle("active");
};


menuBtn.addEventListener("click", changeMenu);