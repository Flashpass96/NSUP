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
