"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

const ThemeToggle = ({ className }: { className?: string }) => {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = () => {
    // `resolvedTheme` is undefined until the client has mounted. By then the
    // next-themes script has already applied the class to <html>, so it can be
    // used as a fallback for early clicks.
    const isDark = resolvedTheme
      ? resolvedTheme === "dark"
      : document.documentElement.classList.contains("dark");

    setTheme(isDark ? "light" : "dark");
  };

  return (
    <Button
      variant="outline"
      size="icon"
      className={className}
      onClick={toggleTheme}
      aria-label="Toggle theme"
    >
      {/* Render both icons with identical markup on server and client; CSS
          decides which one is visible so hydration stays stable. */}
      <Sun className="h-5 w-5 dark:hidden" />
      <Moon className="hidden h-5 w-5 dark:block" />
    </Button>
  );
};

export default ThemeToggle;
