

import Link from "next/link";
import { quickLinks } from "./notFoundData";

const NotFoundFooter = () => {

  return (

    <section className="relative border-t border-border/70 bg-background/60">
      <div className="container mx-auto flex flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
        <span>Still looking for something? Start here:</span>
        <nav
          aria-label="Quick links"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
        >
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-antique-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
};

export default NotFoundFooter;
