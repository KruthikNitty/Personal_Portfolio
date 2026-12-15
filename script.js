// Mobile nav toggle
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });

  // Close on link click (mobile)
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
    });
  });
}

// Footer year
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Resume download + Drive open (Task 3.3 requirement)
function handleResumeClick() {
  // 1) Download local PDF
  const resumePath = "assets/Kruthik-Nitty-Resume.pdf";
  const link = document.createElement("a");
  link.href = resumePath;
  link.download = "Kruthik-Nitty-Resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // 2) Open Google Drive view link in new tab
  const driveLink = document.getElementById("resume-drive-link");
  if (driveLink && driveLink.href && driveLink.href !== "#") {
    window.open(driveLink.href, "_blank");
  }
}

// Make handleResumeClick global
window.handleResumeClick = handleResumeClick;

// GitHub Calendar
if (typeof GitHubCalendar !== "undefined") {
  GitHubCalendar("#github-calendar", "KruthikNitty", {
    responsive: true,
  });
}
