const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
    });
  });
}

const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

function handleResumeClick() {
  const resumePath = "assets/Kruthik-Nitty-Resume.pdf";
  const link = document.createElement("a");
  link.href = resumePath;
  link.download = "Kruthik-Nitty-Resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  const driveLink = document.getElementById("resume-drive-link");
  if (driveLink && driveLink.href && driveLink.href !== "#") {
    window.open(driveLink.href, "_blank");
  }
}

window.handleResumeClick = handleResumeClick;

// GitHub Calendar
if (typeof GitHubCalendar !== "undefined") {
  GitHubCalendar("#github-calendar", "KruthikNitty", {
    responsive: true,
  });
}
