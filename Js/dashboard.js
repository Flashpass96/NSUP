const canvas = document.getElementById("performanceChart");
const ctx = canvas.getContext("2d");
const semesterSelect = document.getElementById("semester-select");

const semesters = ["1st sem", "2nd sem", "1st sem", "2nd sem"];
const cgpa = [3.2, 3.5, 3.6, 3.8];

function drawChart () {
  const width = canvas.parentElement.clientWidth;
  const height = canvas.parentElement.clientHeight;

  canvas.width = width;
  canvas.height = height

  ctx.clearRect(0, 0, width, height);

  const padding = 40;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  const maxCGPA = 4;
  const minCGPA = 0;

  // Grid Lines
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1;

  for (let i = 0; i <=4; i++) {
    const y = padding + (chartHeight / 4) * i;

    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.stroke();

    //Y-axis labels
    ctx.fillStyle = "#64748b";
    ctx.font = "12px Poppins";
    ctx.fillText((4 - 1).toFixed(1), 10, y + 4);
  }

  // Calculate points
  const points = cgpa.map((value, index) => {
    const x = padding + (chartWidth / (cgpa.length - 1)) * index;

    const y = ((maxCGPA - value) / (maxCGPA - minCGPA)) * chartHeight;

    return {x, y, value };
  });

  // Draw line
  ctx.beginPath();

  points.forEach((point, index) => {
    if (index === 0) {
      ctx.moveTo(point.x, point.y);
    } else {
      ctx.lineTo(point.x, point.y);
    }
  });

  ctx.strokeStyle = "#2563eb";
  ctx.lineWidth = 3;
  ctx.stroke();

  //Draw points
  points.forEach((point, index) => {
    ctx.beginPath();
    ctx.arc(point.x, point.y, 5, 0, Math.PI * 2);

    ctx.fillStyle = "#2563eb";
    ctx.font = "12px Poppins";
    ctx.textAlign = "center";
    ctx.fillText(semesters[index], point.x, height - 10);

    //CGPA value
    ctx.fillStyle = "#1e293b"
    ctx.font = "600 12px Poppins";
    ctx.fillText(point.value.toFixed(1), point.x, point.y - 12);
  });
}

drawChart();

window.addEventListener("resize", drawChart);

semesterSelect.addEventListener("change", function () {
  if(this.value === "current") {
    cgpa.splice(0, cgpa.length, 3.2, 3.5, 3.6, 3.8);
    semesters.splice(0, semesters.length, "1st sem", "2nd sem", "1st sem", "2nd sem");
  } else {
    cgpa.splice(0, cgpa.length, 2.8, 3.0, 3.1, 3.4);
    semesters.splice(0, semesters.length, "1st sem", "2nd sem", "1st sem", "2nd sem");
  }

  drawChart();
});

const greetingHeader = document.getElementById("greetingHeader");

greetingHeader.addEventListener("click", function () {
  greetingHeader.classList.toggle("active");
});

const notificationsBell = document.getElementById("notificationBell");
const notificationsDropdown = document.getElementById("notificationDropdown");

notificationsBell.addEventListener("click", function (e) {
  e.stopPropagation();
  notificationsDropdown.classList.add("active");
});

document.addEventListener("click", function () {
  notificationsDropdown.classList.remove("active");
});

notificationsDropdown.addEventListener("click", function (e) {
  e.stopPropagation();
});