# To-do list

![Vue 3.5.18](https://img.shields.io/badge/Vue-3.5.18-42B883?logo=vuedotjs&logoColor=white)
![Build](https://img.shields.io/badge/build%20step-none-ff69b4)
![npm dependencies](https://img.shields.io/badge/npm%20dependencies-0-success)
[![Demo](https://img.shields.io/badge/Demo-Visit%20Website-brightgreen)](https://your-username.github.io/todo-list-pure/)
![License](https://img.shields.io/badge/license-MIT-blue)

A tiny, lightweight to-do list application built with Vue 3. No build tools, no package managers, no backend, and no unnecessary dependencies.


<p align="center">
  <img src="docs/screenshot.png" alt="Screenshot of the app." width="640">
</p>

**Three application files. One vendored framework. Zero build steps.**

This project demonstrates how to build a complete, functional Vue application using nothing more than standard web technologies and a locally bundled Vue runtime. The tasks are stored locally in the browser and never need to leave the device.

🌐 **Live demo:** https://tiagormacedo.github.io/web-applets/todo-list/


## ✨ Features

- **Complete CRUD functionality:** Add, edit, complete, and delete tasks.
- **Automatic persistence:** Changes are automatically saved to your browser's `localStorage`.
- **No backend required:** No server-side application, database, user accounts, or external API.
- **Offline-friendly:** Vue is bundled locally, eliminating the need for a CDN or external framework download. The application files must still be available locally or cached to be used offline.
- **Privacy-focused:** Tasks remain in browser storage. No analytics, tracking cookies, or application-generated external network requests are required.
- **Responsive design:** CSS custom properties, `clamp()`, and flexible layouts adapt the interface to different screen sizes.
- **Lightweight architecture:** No npm dependencies, package manager, bundler, transpiler, or compilation step.
- **Modern browser support:** Designed for modern versions of Chrome, Edge, Firefox, and Safari.
- **Privacy note:** `localStorage` stores data in plaintext. Other JavaScript running within the same origin may be able to access it. Do not use this application to store passwords, sensitive personal information, or other secrets.


## 🚀 Getting started

### Prerequisites

You only need:
- A modern web browser.
- (recommended) A local HTTP server.

No Node.js, npm, Vue CLI, or other development tooling is required. (Node.js is only needed if you choose the optional `npx serve` command below.)

### Installation

Clone the repository:

```bash
git clone https://github.com/tiagormacedo/web-applets/todo-list.git
```

Navigate to this project's directory:

```bash
cd web-applets/todo-list/
```

### Run the application

Start a local HTTP server:

```bash
python3 -m http.server 8000      # using Python on Linux or Mac, or
python -m http.server 8000       # using Python on Windows, or
npx serve -l 8000                # using Node.js (optional), or
php -S localhost:8000            # using PHP.
```

Open the following address in your browser:

```text
http://localhost:8000
```

> [!TIP]
> Alternatively, you can open `index.html` directly in your browser. However, serving the application over HTTP is recommended because browser behavior and storage policies can vary when using `file://` URLs.


## 📁 Project structure

The project deliberately keeps its architecture simple:

```text
todo-list/
├── assets/
│   ├── script.js             # Application state, persistence, and Vue instance
│   ├── style.css             # Layout, responsive styling, and visual presentation
│   └── vue.global.prod.js    # Vendored Vue 3.5.18 production runtime
├── docs/
│   └── screenshot.png        # Application screenshot
├── .gitignore
├── index.html                # Main HTML document and Vue template
└── README.md                 # Project documentation
```


## 🛠️ Technology overview

| Technology | Responsibility |
| --- | --- |
| HTML5 | Application structure and Vue template |
| CSS3 | Styling, layout, and responsiveness |
| JavaScript | Application logic and state management |
| [Vue 3](https://github.com/vuejs/core/releases/tag/v3.5.18) | Reactive user interface |
| [localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) | Persistent browser-side task storage |

Vue is included as a production-ready, globally accessible runtime. The application uses Vue directly in the browser without a compilation or bundling stage.


## 🗺️ Roadmap

Potential improvements and planned features:

- [ ] Confirm before deleting a task.
- [ ] Add dark mode.
- [ ] Introduce Progressive Web App (PWA) support.
- [ ] Implement drag-and-drop task reordering.
- [ ] Add JSON export and import functionality.


## 📜 License

This project is released under the [MIT License](../LICENSE).
