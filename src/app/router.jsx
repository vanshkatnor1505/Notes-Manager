import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";

import Username from "../pages/Username/Username";
import Dashboard from "../pages/Dashboard/Dashboard";
import Notes from "../pages/Notes/Notes";
import Questions from "../pages/Questions/Questions";
import Practice from "../pages/Practice/Practice";
import ErrorPage from "../pages/Error/ErrorPage";
import NoteDetails from "../pages/Notes/NoteDetails";
import QuestionDetails from "../pages/Notes/QuestionDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Username />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      { path: "dashboard", element: <Dashboard /> },
      { path: "notes", element: <Notes /> },
      { path: "notes/:id", element: <NoteDetails /> },       
      { path: "questions", element: <Questions /> },
      { path: "questions/:id", element: <QuestionDetails /> }, 
      { path: "practice", element: <Practice /> },
    ],
  },
]);
