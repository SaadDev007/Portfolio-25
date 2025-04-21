"use client";
import { useContext } from "react";
import { ThemeContext } from "../contexts/themeContext";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

const ThemeToggle: React.FC = () => {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-5 right-5 p-2 rounded-full bg-gray-800 text-gray-200 dark:bg-gray-200 dark:text-gray-800 transition-colors duration-200 z-50"
      aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDarkMode ? (
        <LightModeIcon className="h-6 w-6" />
      ) : (
        <DarkModeIcon className="h-6 w-6" />
      )}
    </button>
  );
};

export default ThemeToggle;
