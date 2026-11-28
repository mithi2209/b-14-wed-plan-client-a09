

const NotFoundBackground = () => {
  
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_20%,rgba(185,154,117,0.16),transparent_45%),radial-gradient(ellipse_at_85%_80%,rgba(112,83,67,0.1),transparent_45%)] dark:bg-[radial-gradient(ellipse_at_15%_20%,rgba(185,154,117,0.14),transparent_45%),radial-gradient(ellipse_at_85%_80%,rgba(232,220,203,0.06),transparent_45%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 size-[28rem] rounded-full border border-antique-gold/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 size-[32rem] rounded-full border border-dashed border-antique-gold/15"
      />
    </>
  );
};

export default NotFoundBackground;
