<div align="center">
  <img src="assets/cover.svg" alt="Raghav Chouhan · B.Tech Computer Science &amp; Engineering · Semester 01" width="100%">
</div>

# Web Development Practical Lab

Five browser-based practicals from the first semester at **Rungta International Skills University**. Each folder contains the source files and an output screenshot.

[Practicals](#practicals) · [Repository structure](#repository-structure) · [Run locally](#run-locally) · [Portfolio](#portfolio)

## Practicals

| Unit | Practical | What it covers | Output |
| :--- | :--- | :--- | :--- |
| [01](UNIT-1/index.html) | My Introduction Page | Personal profile, education, hobbies and profile links | [Screenshot](UNIT-1/Output_Screenshot.png) |
| [02](UNIT-2/registration.html) | Student Registration Form | Form controls, required fields and a student table | [Screenshot](UNIT-2/Output_Screenshot.png) |
| [03](UNIT-3/index.html) | My College Webpage | College navigation, welcome section and course boxes | [Screenshot](UNIT-3/Screenshot3.png) |
| [04](UNIT-4/index.html) | Simple Calculator | Four arithmetic operations with JavaScript | [Screenshot](UNIT-4/Screenshot-4.png) |
| [05](UNIT-5/index.html) | Personal Portfolio | Profile, projects, achievements, credentials and contact links | [Screenshot](UNIT-5/Screenshot-5.png) |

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

[View portfolio screenshot](UNIT-5/Screenshot-5.png) · [Download CV](UNIT-5/Raghav_Chouhan_CV.docx)

## Technologies

HTML5 · CSS3 · JavaScript · JSON

---

**Raghav Chouhan**  
[B.Tech CSE · Semester 01](https://github.com/raghavchouhan)  
[GitHub](https://github.com/raghavchouhan) · [LinkedIn](https://www.linkedin.com/in/raghavchouhan/)
