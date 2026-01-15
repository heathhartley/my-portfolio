import { Routes, Route, NavLink, Link } from "react-router-dom";
import AboutMe from "./pages/aboutme";
import Projects from "./pages/projects";

export default function App() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `hover:text-blue-400 transition-colors duration-300 ${
      isActive ? "text-blue-400 font-semibold" : ""
    }`;

  return (
    <div>
      <header className="bg-gray-900 text-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center py-4 px-6">
          <Link className="text-2xl font-bold hover:text-blue-400" to="/">
            My Portfolio
          </Link>
          <nav>
            <ul className="flex space-x-6">
              <li>
                <NavLink className={linkClass} to="/aboutme">
                  About
                </NavLink>
              </li>
              <li>
                <NavLink className={linkClass} to="/projects">
                  Projects
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <Routes>
        <Route path="/aboutme" element={<AboutMe />} />
        <Route path="/projects" element={<Projects />} />
        <Route
          path="/"
          element={<div className="p-8 text-center text-3xl">Home page content</div>}
        />
      </Routes>
    </div>
  );
}
