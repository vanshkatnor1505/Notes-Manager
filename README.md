# 📘 Notes & Practice Manager App

A modern productivity web application built with **React.js** and **CSS Modules**, designed to help users manage notes, questions, and practice content efficiently.

The app integrates with **Supabase** for backend storage and database functionality, providing a clean, scalable, and modular architecture.

---

## 🚀 Tech Stack

- **Frontend:** React.js (Vite)
- **Styling:** CSS Modules
- **Routing:** React Router
- **Backend & Storage:** Supabase (Database + File Storage)
- **State Persistence:** LocalStorage
- **Build Tool:** Vite

---

## ✨ Features

### 👤 1. Onboarding / Username Persistence

- Collects username on first visit  
- Persists username in localStorage  
- Redirects user to main app after onboarding  
- Custom hook for username access across the app  

**Files:**
- `src/pages/Username/Username.jsx`
- `src/hooks/useUsername.js`

---

### 🏗 2. App Shell & Navigation

- Structured layout with Sidebar + Topbar  
- MainLayout wrapper for all pages  
- Client-side routing using React Router  
- Clean, modular architecture  

**Files:**
- `src/components/layout/MainLayout.jsx`
- `src/components/layout/Sidebar.jsx`
- `src/components/layout/Topbar.jsx`
- `src/app/router.jsx`

---

### 📊 3. Dashboard

- Overview statistics (Notes count, Questions count)  
- Quick Action Buttons:
  - New Note
  - Practice
  - Questions  
- Analytics-style overview card  

**File:**
- `src/pages/Dashboard/Dashboard.jsx`

---

### 📝 4. Notes Management

Complete notes system with file support.

**Features:**
- Grid view of notes  
- Add note modal  
- File upload to Supabase Storage  
- Preview modal  
- Note detail page  
- Delete notes  
- Public URL generation for uploaded files  

**Files:**
- `src/pages/Notes/Notes.jsx`
- `src/components/notes/NotesGrid.jsx`
- `src/components/notes/NoteCard.jsx`
- `src/components/notes/AddNoteModal.jsx`
- `src/components/notes/NotePreviewModal.jsx`
- `src/pages/Notes/NoteDetails.jsx`
- `src/services/notes.service.js`

---

### ❓ 5. Questions Management & Practice Mode

**Features:**
- Add new questions  
- Delete questions  
- Question detail view  
- Sequential practice mode  
- Show/Hide answer functionality  
- Inline error handling  

**Files:**
- `src/pages/Questions/Questions.jsx`
- `src/components/questions/AddQuestionModal.jsx`
- `src/components/questions/QuestionCard.jsx`
- `src/pages/Notes/QuestionDetails.jsx`

---

### 🔎 6. Practice Search & Cross-Content Filtering

Unified search experience across:

- Notes  
- Questions  
- MCQs (if enabled)  

**Features:**
- Tabbed results view  
- Cross-content filtering  
- Start MCQ game navigation  
- Navigation to `/mcq` route (currently referenced but not registered)  

**File:**
- `src/pages/Practice/Practice.jsx`

---

### 🎯 7. MCQ Support (Database-Backed)

- Queries `mcqs` table from Supabase  
- Used inside Practice page  
- Previously referenced in Dashboard  
- Can be removed, but requires cleanup in `Practice.jsx`  

**File Reference:**
- `src/pages/Practice/Practice.jsx`

---

### ☁️ 8. Supabase Integration

- Database operations (notes, questions, mcqs)  
- Storage uploads for notes  
- Public file URL generation  
- Auth-free usage  

**Files:**
- `src/services/supabase.js`
- `src/supabaseClient.js`

---

### 🎨 9. Theme & Global Utilities

- Theme toggle helper  
- Theme persisted in localStorage  
- Global CSS variables  
- Applied on app load  

**Files:**
- `src/utils/theme.js`
- `src/styles/theme.css`
- `src/main.jsx`

---

### 🧩 10. Shared UI Components

Reusable UI primitives used across the application:

- `Button`
- `Input`
- `Tag`
- Modal components
- Loader components

**Files:**
- `src/components/ui/Button.jsx`
- `src/components/ui/Input.jsx`
- `src/components/ui/Tag.jsx`

---

### ⚠️ 11. Error Handling

- Centralized routing error page  
- Inline error states in components  
- Graceful failure handling for DB operations  

**File:**
- `src/pages/Error/ErrorPage.jsx`

---

## 🛠 Project Structure
    src/
├── app/
├── components/
│ ├── layout/
│ ├── notes/
│ ├── questions/
│ └── ui/
├── pages/
│ ├── Dashboard/
│ ├── Notes/
│ ├── Questions/
│ ├── Practice/
│ ├── Username/
│ └── Error/
├── services/
├── styles/
├── utils/
└── main.jsx


---

## 📦 Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone <your-repo-url>
cd <project-folder>

npm install

VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key

npm run dev

npm run build

 
