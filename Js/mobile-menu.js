const menuToggle = document.getElementById("menuToggle");
const navBar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
  navBar.classList.toggle("active");

  const icon = menuToggle.querySelector("i");
  if(navBar.classList.contains("active")){
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark");
  }else {
    icon.classList.remove("fa-xmarks");
    icon.classList.add("fa-bars");
  }
});

const navItems = document.getElementById("navbar a");

navItems.forEach(link => {
  link.addEventListener("click", () => {
    navItems.classList.remove("active")
  });
});
