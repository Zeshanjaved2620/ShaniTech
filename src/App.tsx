import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ArticleDetail from "./pages/ArticleDetail";
import "./styles/global.css";

import useReveal from "./hooks/useReveal";
import useCounter from "./hooks/useCounter";
import useScrollProgress from "./hooks/useScrollProgress";

import Author from "./pages/Author";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";


import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

import Admin from "./pages/Admin";
import AddArticle from "./pages/AddArticle";
import EditArticle from "./pages/EditArticle";

function App() {
  useReveal();
  useCounter();
  useScrollProgress();

  return (
    <BrowserRouter>
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Article Detail (ONLY SLUG) */}
        <Route
          path="/article/:slug"
          element={
            <ProtectedRoute>
              <ArticleDetail />
            </ProtectedRoute>
          }
        />

        {/* Author */}
        <Route
          path="/author"
          element={
            <ProtectedRoute>
              <Author />
            </ProtectedRoute>
          }
        />

        {/* Profile */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Admin */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <Admin />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/add-article"
          element={
            <AdminRoute>
              <AddArticle />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/edit/:id"
          element={
            <AdminRoute>
              <EditArticle />
            </AdminRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;