<div align="center">
  <img src="assets/cover.svg" alt="Raghav Chouhan · B.Tech Computer Science &amp; Engineering · Semester 01" width="100%">
</div>

# Web Development Practical Lab

Five browser-based practicals from the first semester at **Rungta International Skills University**. Each folder contains the source files and an output screenshot.

[Practicals](#practicals) · [Repository structure](#repository-structure) · [Run locally](#run-locally) · [Portfolio](#portfolio)

## Practicals

| Unit | Practical | What it covers | Output |
| :--- | :--- | :--- | :--- |
| [01](Unit-1/index.html) | My Introduction Page | Personal profile, education, hobbies and profile links | [Screenshot](Unit-1/Output_Screenshot.png) |
| [02](Unit-2/registration.html) | Student Registration Form | Form controls, required fields and a student table | [Screenshot](Unit-2/Output_Screenshot.png) |
| [03](Unit-3/index.html) | My College Webpage | College navigation, welcome section and course boxes | [Screenshot](Unit-3/Output_Screenshot.png) |
| [04](Unit-4/index.html) | Simple Calculator | Four arithmetic operations with JavaScript | [Screenshot](Unit-4/Output_Screenshot.png) |
| [05](portfolio/index.html) | Personal Portfolio | Profile, projects, achievements, credentials and contact links | [Screenshot](portfolio/Output_Screenshot.png) |

## Repository structure

~~~text
.
├── README.md
├── assets/
│   └── cover.svg
├── Unit-1/
│   ├── index.html
│   ├── profile.jpeg
│   └── Output_Screenshot.png
├── Unit-2/
│   ├── registration.html
│   └── Output_Screenshot.png
├── Unit-3/
│   ├── index.html
│   ├── style.css
│   ├── college-logo.png
│   └── Screenshot3.png
├── Unit-4/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── Screenshot 4.png
└── portfolio/
    ├── index.html
    ├── style.css
    ├── script.js
    ├── student.json
    ├── profile.jpeg
    ├── Raghav_Chouhan_CV.docx
    └── Screenshot 5.png
~~~

## Run locally

1. Download the repository and open the folder in VS Code.
2. Open any practical's HTML file in a browser.
3. For the portfolio's JSON loading, serve the folder with VS Code Live Server or run the following command from the repository root.

   ~~~bash
   python -m http.server 8000
   ~~~

   Then visit [localhost:8000/portfolio/](http://localhost:8000/portfolio/). The portfolio also includes fallback content for opening `index.html` directly.

The registration form is a local demonstration. It shows a confirmation and does not save submissions.

## Portfolio

The final practical brings the semester's work together in a personal site.

- Light and dark themes with a saved preference
- Project filters for Python and JavaScript
- Education, hackathon highlights and learning credentials
- A downloadable Word CV
- Responsive layouts for smaller screens

[View portfolio screenshot](portfolio/Output_Screenshot.png) · [Download CV](portfolio/Raghav_Chouhan_CV.docx)

## Technologies

HTML5 · CSS3 · JavaScript · JSON

---

**Raghav Chouhan**  
[B.Tech CSE · Semester 01](https://github.com/raghavchouhan)  
[GitHub](https://github.com/raghavchouhan) · [LinkedIn](https://www.linkedin.com/in/raghavchouhan/)
