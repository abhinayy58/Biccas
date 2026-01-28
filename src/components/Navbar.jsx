import { Link, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";

const links = [
  { label: "Home", path: "/" },
  { label: "Product", path: "/product" },
  { label: "FAQ", path: "/faq" },
  { label: "Blog", path: "/blog" },
  { label: "About Us", path: "/about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-white/70 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-8xl items-center justify-between md:px-24 px-8 py-6">
        {/* Logo */}
        <Link to="/">
          <img src="/Images/logo.svg" alt="Logo" className="h-8" />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden gap-8 md:flex">
          {links.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${
                    isActive
                      ? "text-text-active"
                      : "text-text-muted hover:text-text-active"
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Auth Buttons */}
        <div className="hidden items-center gap-4 md:flex">
          <NavLink to="/login" className="text-sm font-medium text-text-active">
            Login
          </NavLink>
          <NavLink
            to="/signup"
            className="rounded-full bg-primary px-5 py-2 text-sm text-white"
          >
            Signup
          </NavLink>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="text-2xl text-text-muted focus:outline-none md:hidden"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t bg-white/90 px-6 py-4 backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-4">
            {links.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `text-sm font-medium ${
                      isActive
                        ? "text-text-active"
                        : "text-text-muted hover:text-text-active"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Mobile Auth Buttons */}
          <div className="mt-6 flex flex-col gap-3">
            <NavLink
              to="/login"
              onClick={() => setOpen(false)}
              className="rounded border border-gray-200 py-2 text-center text-text-active"
            >
              Login
            </NavLink>

            <NavLink
              to="/signup"
              onClick={() => setOpen(false)}
              className="rounded bg-primary py-2 text-center text-white"
            >
              Signup
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
}
