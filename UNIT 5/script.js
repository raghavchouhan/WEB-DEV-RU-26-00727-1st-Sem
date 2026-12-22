const buttons = document.querySelectorAll(".filters button");

function filterProjects(language) {
  document.querySelectorAll(".project").forEach(function(project) {
    project.hidden = language !== "all" && project.dataset.language !== language;
  });
  buttons.forEach(function(button) {
    button.setAttribute("aria-pressed", button.dataset.filter === language ? "true" : "false");
  });
}

buttons.forEach(function(button) {
  button.addEventListener("click", function() {
    filterProjects(button.dataset.filter);
  });
});

const themeButton = document.getElementById("theme-toggle");
function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeButton.textContent = dark ? "Light mode" : "Dark mode";
  themeButton.setAttribute("aria-pressed", dark ? "true" : "false");
}

try {
  setTheme(localStorage.getItem("portfolio-theme") === "dark");
} catch (error) {
  setTheme(false);
}

themeButton.addEventListener("click", function() {
  const dark = !document.body.classList.contains("dark");
  setTheme(dark);
  try {
    localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  } catch (error) {
    // The toggle still works when browser storage is unavailable.
  }
});

// The page also works directly from index.html with the text in the HTML.
if (location.protocol !== "file:") {
  fetch("student.json").then(function(response) {
    if (!response.ok) throw new Error("Profile unavailable");
    return response.json();
  }).then(function(student) {
    document.getElementById("student-name").textContent = student.name;
    document.getElementById("student-intro").textContent = student.introduction;
    document.getElementById("university").textContent = student.university;
  }).catch(function() {
    // Keep the profile already written in the HTML.
  });
}
