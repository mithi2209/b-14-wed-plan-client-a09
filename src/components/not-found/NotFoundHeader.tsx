

import NavbarLogo from "@/components/shared/navbar/NavbarLogo";
import ThemeToggle from "@/components/shared/ThemeToggle";

const NotFoundHeader = () => {
  return (
    <header className="relative z-10 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <NavbarLogo />
        <ThemeToggle />
      </div>
    </header>
  );
};

export default NotFoundHeader;
