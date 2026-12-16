<div align="center">

  # To-do list
  
  ![Vue 3.5.18](https://img.shields.io/badge/Vue-3.5.18-42B883?logo=vuedotjs&logoColor=white)
  ![PWA](https://img.shields.io/badge/PWA-installable%20%26%20offline-5A0FC8)
  ![Build](https://img.shields.io/badge/build%20step-none-ff69b4)
  [![Demo](https://img.shields.io/badge/Demo-Website-brightgreen)](https://tiagormacedo.github.io/web-applets/todo-list/)
  ![License](https://img.shields.io/badge/license-MIT-blue)

  A tiny, lightweight to-do list PWA built with Vue 3. <br>
  No build tools, no package managers, and no backend. <br>
  Install it on your device and use it offline.
  
  <img src="./screenshot.png" alt="Screenshot of the app." width="480">

</div>

This project demonstrates how to build a complete, installable, offline-capable Vue application using standard web technologies and a locally bundled Vue runtime. The tasks are stored locally in the browser and never need to leave the device.

🌐 **Live demo:** https://tiagormacedo.github.io/web-applets/todo-list/


## ✨ Features

- **Complete CRUD functionality:** Add, edit, complete, and delete tasks.
- **Automatic persistence:** Changes are automatically saved to your browser's `localStorage`.
- **Installable (PWA):** A web app manifest and a full set of icons (including a maskable icon for Android adaptive launchers) let you install the app to your home screen or desktop and launch it like a native app.
- **Works offline:** A service worker pre-caches the application shell, so the app loads and runs without a network connection after the first visit.
- **No backend required:** No server-side application, database, user accounts, or external API.
- **Privacy-focused:** Tasks remain in browser storage. No analytics, tracking cookies, or application-generated external network requests. The service worker caches only the application's own assets.
- **Responsive design:** CSS custom properties, `clamp()`, and flexible layouts adapt the interface to different screen sizes.
- **Lightweight architecture:** No npm dependencies, package manager, bundler, transpiler, or compilation step.
- **Modern browser support:** Designed for modern versions of Chrome, Edge, Firefox, and Safari.
- **Privacy note:** `localStorage` stores data in plaintext. Other JavaScript running within the same origin may be able to access it. Do not use this application to store passwords, sensitive personal information, or other secrets.


## 📱 Installing the app

The app can be installed directly from the [live demo](https://tiagormacedo.github.io/web-applets/todo-list/) or from your own local server:
- **Android (Chrome):** Open the app, then tap *Install app* in the address bar.
- **Desktop (Chrome / Edge):** Open the app and click the *install icon* in the address bar, then confirm.
- **iOS / iPadOS (Safari):** Open the app, tap *Share → Add to Home Screen*, then confirm.
- **Firefox and other browsers:** Installation is not supported everywhere, but the app still runs in the tab and works offline once the service worker has cached it.


## 🚀 Getting started

### Prerequisites

You only need:
- A modern web browser.
- A local HTTP server, to enable the PWA features.

No Node.js, npm, Vue CLI, or other development tooling is required. (Node.js is only needed if you choose the optional `npx serve` command below.)

### Installation

Clone the repository:

```bash
git clone https://github.com/tiagormacedo/web-applets.git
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

Alternatively, you can open `index.html` directly in your browser. However, serving the application over HTTP (like the `localhost` above) is required for the PWA features: service worker registration, offline caching, and installation only work in a secure context. If you open `index.html` directly, the app will still run, but the service worker will not register and the install/offline capabilities will be unavailable.


## 📁 Project structure

```text
todo-list/
├── assets/
│   ├── script.js                # application logic: add, edit, delete, etc.
│   ├── style.css                # app design, styling and layout
│   └── vue.global.prod.js       # vendored Vue runtime local copy
├── icons/
│   ├── icon-192.png             # standard home-screen icon
│   ├── icon-512.png             # high-resolution icon
│   └── icon-maskable-512.png    # Android adaptive ("maskable") icon
├── .gitignore                   # list of files that git will not track
├── index.html                   # the app itself (online and offline)
├── manifest.webmanifest         # PWA manifest: app name, icons, colors, display mode
├── README.md                    # project documentation
├── screenshot.png               # application screenshot displayed above
└── sw.js                        # service worker: pre-caches the app shell for offline use
```


## 🛠️ Technology overview

| Technology | Responsibility |
| --- | --- |
| HTML5 | Application structure and Vue template |
| CSS3 | Styling, layout, and responsiveness |
| JavaScript | Application logic, state management, and service worker registration |
| [Vue 3](https://github.com/vuejs/core/releases/tag/v3.5.18) | Reactive user interface |
| [Web App Manifest](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest) | Install metadata: name, icons, colors, and display mode |
| [Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API) / [Cache Storage](https://developer.mozilla.org/en-US/docs/Web/API/CacheStorage) | Offline support: pre-caching and serving the application shell |
| [localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) | Persistent browser-side task storage |

Vue is included as a production-ready, globally accessible runtime. The application uses Vue directly in the browser without a compilation or bundling stage.

### How offline support works

When the service worker (`sw.js`) is first registered, it pre-caches the application shell (HTML, CSS, JavaScript, Vue runtime, icons, and manifest). On subsequent visits it serves those assets from the cache, so the app opens and runs even with no network connection. Your tasks never require the network: they live in `localStorage` on the device.

> [!TIP]
> If you modify the application files and don't see your changes, the service worker is serving the previously cached assets. Update the cache version in `sw.js` (or unregister it via DevTools → Application → Service workers) and reload.


## 🗺️ Roadmap

Potential improvements and planned features:

- [ ] Add deadlines to tasks.
- [ ] Confirm before deleting a task.
- [ ] Add delete all, import and export functionalities.
- [ ] Implement drag-and-drop task reordering.
- [ ] Add dark mode.
- [ ] Notify users when a new version of the app is available.


## 📜 License

This project is released under the [MIT License](../LICENSE).
