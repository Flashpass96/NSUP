const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  if(window.scrollY > 80){
    header.classList.add("sticky");
  }else{
    header.classList.remove("sticky");
  }
});

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {
  link.addEventListener("click", function(e){
    const targetId = this.getAttribute("href");
    if(targetId.startsWith("#")) return;

    e.preventDefault();

    const targetSection = document.querySelector(targetId);
    if(targetSection){
      targetSection.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});


