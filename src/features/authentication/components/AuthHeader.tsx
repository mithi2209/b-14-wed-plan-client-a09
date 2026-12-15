
import Link from "next/link";

const AuthHeader = () => {
  return (
    <header className="w-full border-b border-[#E8DCCB]/70 bg-ivory/90 dark:border-[#514033] dark:bg-dark-espresso/90">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        {/* Logo */}
        <Link
          href="/"
          aria-label="WedPlan Home"
          className="group inline-flex items-center gap-0.5"
        >
          <span className="font-heading text-3xl text-espresso transition-colors duration-300 group-hover:text-mocha dark:text-[#F5EADF] dark:group-hover:text-antique-gold">
            Wed
          </span>

          <span className="font-heading text-3xl text-antique-gold">
            Plan
          </span>

          <span className="mb-5 ml-0.5 size-1.5 rounded-full bg-antique-gold" />
        </Link>

        {/* Back to Home */}
        <Link
          href="/"
          className="group inline-flex items-center gap-2 text-xs font-semibold text-mocha transition-colors duration-300 hover:text-espresso sm:text-sm dark:text-[#D5C2AE] dark:hover:text-antique-gold"
        >
          <span className="transition-transform duration-300 group-hover:-translate-x-1">
            ←
          </span>
          Back to Home
        </Link>
      </div>
    </header>
  );
};

export default AuthHeader;
