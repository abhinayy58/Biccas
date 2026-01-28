import { NavLink } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="mt-4 text-lg text-text-muted">Page not found</p>

      <NavLink to="/" className="mt-6 rounded bg-primary px-6 py-2 text-white">
        Go Home
      </NavLink>
    </div>
  );
}
