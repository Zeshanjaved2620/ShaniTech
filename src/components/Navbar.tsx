
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { categories } from "../data/categories";
import { useAuth } from "../context/AuthContext";


export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `link-underline text-sm font-medium ${isActive ? "text-signal after:w-full" : ""}`;

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate("/");
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-base/90 backdrop-blur-md border-b border-base-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="group flex items-center gap-2">
          <span className="relative flex h-8 w-8 items-center justify-center rounded border border-signal/50">
            <span className="absolute inset-0 rounded bg-signal/10 group-hover:bg-signal/20 transition-colors" />
            <span className="font-mono text-sm text-signal">&gt;_</span>
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-ink">
            Shani<span className="text-signal">Tech</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 lg:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          {/* Categories dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setCategoriesOpen(true)}
            onMouseLeave={() => setCategoriesOpen(false)}
          >
            <button
              className="flex items-center gap-1 text-sm font-medium text-ink-muted transition-colors hover:text-signal"
              aria-expanded={categoriesOpen}
            >
              Categories
              <svg
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  categoriesOpen ? "rotate-180" : ""
                }`}
                viewBox="0 0 12 12"
                fill="none"
              >
                <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>

            <AnimatePresence>
              {categoriesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3"
                >
                  <div className="card-surface p-2 shadow-2xl shadow-black/50">
                    {categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/category/${cat.slug}`}
                        className="group flex items-start gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-base-panel"
                      >
                        <span
                          className="mt-0.5 font-mono text-[10px] rounded border px-1.5 py-0.5"
                          style={{ borderColor: cat.accent, color: cat.accent }}
                        >
                          {cat.shortLabel}
                        </span>
                        <span>
                          <span className="block text-sm font-medium text-ink group-hover:text-signal">
                            {cat.name}
                          </span>
                          <span className="block text-xs text-ink-faint line-clamp-1">
                            {cat.description}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </div>

        {/* Auth buttons desktop */}
        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <>
              <span className="font-mono text-xs text-ink-muted">
                hi, <span className="text-signal">{user.name}</span>
              </span>
              <button onClick={handleLogout} className="btn-ghost !px-4 !py-2">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost !px-4 !py-2">
                Log in
              </Link>
              <Link to="/signup" className="btn-primary !px-4 !py-2">
                Sign up
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="flex h-9 w-9 items-center justify-center rounded border border-base-border lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <div className="flex flex-col gap-1.5">
            <motion.span
              animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 6 : 0 }}
              className="h-[1.5px] w-5 bg-ink"
            />
            <motion.span
              animate={{ opacity: mobileOpen ? 0 : 1 }}
              className="h-[1.5px] w-5 bg-ink"
            />
            <motion.span
              animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -6 : 0 }}
              className="h-[1.5px] w-5 bg-ink"
            />
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-b border-base-border bg-base lg:hidden"
          >
            <div className="container-page flex flex-col gap-1 py-4">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-ink hover:bg-base-panel"
              >
                Home
              </Link>

              <button
                onClick={() => setMobileCategoriesOpen((v) => !v)}
                className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-ink hover:bg-base-panel"
              >
                Categories
                <svg
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    mobileCategoriesOpen ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 12 12"
                  fill="none"
                >
                  <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
              <AnimatePresence>
                {mobileCategoriesOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="flex flex-col overflow-hidden pl-3"
                  >
                    {categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/category/${cat.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="rounded-md px-3 py-2 text-sm text-ink-muted hover:bg-base-panel hover:text-signal"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-ink hover:bg-base-panel"
              >
                Contact
              </Link>

              <div className="mt-2 flex gap-2 border-t border-base-border pt-4">
                {user ? (
                  <button onClick={handleLogout} className="btn-ghost w-full">
                    Log out ({user.name})
                  </button>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className="btn-ghost w-1/2"
                    >
                      Log in
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setMobileOpen(false)}
                      className="btn-primary w-1/2"
                    >
                      Sign up
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}