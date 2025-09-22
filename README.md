# 📝 Offline Notes

Offline Notes is a **React + TypeScript** offline-first note-taking app with **Supabase authentication** and a simple Node.js backend.  
The project is structured as a **monorepo** using npm workspaces.

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 1. Install frontend
```bash
npm run dev:web
```

### 1. Install backend
```bash
npm run dev:api
```

## 🔑 Authentication

Authentication works in two modes:
1. With Supabase keys configured → uses Supabase Auth (signup, login, email confirmation, session persistence).
2. Without keys → falls back to a fake local auth for development/demo, storing sessions in localStorage.

## 📚 API Overview

### 📒 Notebooks
- `GET /api/notebooks` → list all notebooks  
- `POST /api/notebooks` → create new notebook `{ name, description? }`  
- `GET /api/notebooks/:id` → get single notebook  
- `PUT /api/notebooks/:id` → update notebook `{ name, description? }`  
- `DELETE /api/notebooks/:id` → delete notebook  
