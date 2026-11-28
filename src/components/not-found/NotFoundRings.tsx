const NotFoundRings = () => {
  return (
    <svg
      className="not-found-rings mt-2 w-40 max-w-[60%] drop-shadow-sm sm:w-48"
      viewBox="0 0 240 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Interlocking wedding rings</title>
      <defs>
        <linearGradient
          id="notFoundRingLeft"
          x1="35"
          y1="25"
          x2="145"
          y2="130"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#D9AD83" />
          <stop offset="1" stopColor="#985B32" />
        </linearGradient>
        <linearGradient
          id="notFoundRingRight"
          x1="205"
          y1="25"
          x2="95"
          y2="130"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#E8C49E" />
          <stop offset="1" stopColor="#B87A4F" />
        </linearGradient>
      </defs>

      <circle
        cx="91"
        cy="75"
        r="55"
        stroke="url(#notFoundRingLeft)"
        strokeWidth="9"
      />
      <circle
        cx="149"
        cy="75"
        r="55"
        stroke="url(#notFoundRingRight)"
        strokeWidth="9"
      />

      <circle
        className="not-found-sparkle"
        cx="20"
        cy="34"
        r="3"
        fill="#B99A75"
      />
      <circle
        className="not-found-sparkle not-found-sparkle-delay"
        cx="220"
        cy="42"
        r="2.5"
        fill="#B99A75"
      />
      <circle
        className="not-found-sparkle not-found-sparkle-delay-2"
        cx="197"
        cy="132"
        r="2"
        fill="#B99A75"
      />
    </svg>
  );
};

export default NotFoundRings;
