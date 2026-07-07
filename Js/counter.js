const counters = document.querySelectorAll("[data-target]");
const statsSection = document.getElementById("statistics");

let started = false;

function startCounter(){

  if(started) return;

  started = true;

  counters.forEach(counter => {
    const target = Number(counter.dataset.target);

    let count = 0;

    const increment = target / 100;

    const updateCounter = () => {

      count += increment;

      if(count < target) {

        counter.textContent = Math.ceil(count);

        requestAnimationFrame(updateCounter);

      }else{

        if(target === 95) {

          counter.textContent = target + "%";

        }else if(target >= 1000) {

          counter.textContent = target.toLocaleString() + "+";

        }else{

          counter.textContent = target;

        }
      }
    }

    updateCounter();

  });
}

const counterObserver = new IntersectionObserver((entries)=> {

    entries.forEach(entry=> {

        if(entry.isIntersecting) {

            startCounter();

        }

    });

},{
    threshold:0.5
});

counterObserver.observe(statsSection);

const year = document.getElementById("year");
const thisyear = new Date().getFullYear();
year.setAttribute("datetime", thisyear);
year.textContent = thisyear;

const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  if(window.scrollY > 500){
    scrollTopBtn.classList.add("show");
  }else{
    scrollTopBtn.classList.remove("show");
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top:0,
    behavior: "smooth"
  });
});