# Registration Form Template

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) ![Live Demo](https://img.shields.io/badge/Live%20Demo-2F855A?style=flat-square&logo=githubpages&logoColor=white)

🌐 [العربية](README.ar.md)

A single-page registration form template: a translucent card over a background photo, with a full set of styled inputs.

**[Open the live demo](https://mohamedalnatsh.github.io/Form/)**

---

## Overview

A starting point for a sign-up or profile form. The markup covers the fields most forms need (username, full name, age, email, password, phone, address, country, notes), and the stylesheet gives them a glassy card over a background image with a profile avatar on top.

## Features

- **Complete field set**, username, full name, age, email, password, phone, address, country, notes.
- **Glass card layout**, a translucent panel over a background photo, with a circular profile image.
- **Two files**, `index.html` for the structure, `template.css` for everything visual, so a re-theme is one file.
- **Easy to extend**, add validation or a backend by wiring the form's submit handler.

## Tech Stack

| Area | Stack |
| :--- | :--- |
| Markup | HTML5 |
| Styling | CSS3 |
| Hosting | GitHub Pages |

## Screenshots

![Form preview](template_images/template_screen_shout.png)

## Getting Started

No build step and no dependencies. Clone the repository:

```bash
git clone https://github.com/mohamedalnatsh/Form.git
cd Form
```

Open `index.html` directly in a browser, or serve the folder locally:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Customization

- **Image paths** in `template.css` are relative to the project root (`template_images/...`); if you move the files, update them.
- **Fields**: add or remove inputs in `index.html`; the styling applies to `input`, `select` and `textarea` through `template.css`.
- **Colours**: the submit button is `input[type="submit"]`, the panel is the form container.
- **Background and avatar**: replace `template_images/background.jpg` and `template_images/profile.jpg`.
- **Arabic**: add `dir="rtl"` and `lang="ar"` to the `<html>` element and the layout flips.
- **Validation and sending**: the form has no submit handler yet; wire it to your own endpoint.

## Project Structure

```text
Form/
├── index.html          # the registration form
├── template.css        # card, background and input styles
└── template_images/
    ├── background.jpg
    ├── profile.jpg
    └── template_screen_shout.png
```

## Author

**Mohamed Abdalnabi (AL-Natsha)**, front-end and software developer.

- GitHub: [@mohamedalnatsh](https://github.com/mohamedalnatsh)
- Portfolio: [mohamedalnatsh.github.io/portfolio](https://mohamedalnatsh.github.io/portfolio/)
- Email: [mohamed.alnatsh@gmail.com](mailto:mohamed.alnatsh@gmail.com)

## License

No license file is included in this repository. Ask the author before reusing the code.
