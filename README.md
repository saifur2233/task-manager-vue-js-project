# 🗒️ Vue 3 Task Manager App

A simple and beginner-friendly **Task Manager** web app built using **Vue.js 3 + Vite + Pinia**.  
You can add, toggle (mark as done), and delete tasks — a perfect first project for learning modern Vue.

---

## 🚀 Features

✅ Add new tasks  
✅ Mark tasks as complete/incomplete  
✅ Delete tasks  
✅ Reactive UI using Pinia store  
✅ Clean, minimal, and responsive design  

---

## 🧰 Tech Stack

| Layer | Technology |
|--------|-------------|
| Frontend | [Vue.js 3](https://vuejs.org/) |
| Tooling | [Vite](https://vitejs.dev/) |
| State Management | [Pinia](https://pinia.vuejs.org/) |
| Routing | Vue Router |
| Styling | Plain CSS (scoped per component) |

---

## 📦 Project Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/yourusername/task-manager.git
cd task-manager
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Run the Development Server
```bash
npm run dev
```

Then open your browser at 👉 http://localhost:5173

### 🧩 Folder Structure
```
task-manager/
│
├── index.html
├── package.json
├── vite.config.js
│
├── src/
│   ├── assets/
│   ├── components/
│   │    ├── TaskForm.vue
│   │    └── TaskList.vue
│   ├── store/
│   │    └── taskStore.js
│   ├── views/
│   │    └── HomeView.vue
│   ├── router/
│   │    └── index.js
│   ├── App.vue
│   └── main.js
│
└── README.md
```

### 🧠 How It Works

- The app uses Pinia (taskStore.js) to manage all tasks globally.
- TaskForm.vue lets you add new tasks.
- TaskList.vue displays and allows toggling/deleting tasks.
- HomeView.vue combines both components into a single page.
- App.vue uses <router-view /> to display routes.

