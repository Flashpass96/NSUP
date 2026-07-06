const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");

  const icon = menuToggle.querySelector("i");

  if(navbar.classList.contains("active")){

    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark");

  }else {

    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");

  }
});

const navItems = document.querySelectorAll(".navbar a");

navItems.forEach(link => {
  link.addEventListener("click", ()=>{
    navbar.classList.remove("active");
  });
});