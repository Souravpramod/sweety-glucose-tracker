import "../styles/Logo.css"
function SweetyLogo() {
  return (
    <div className="sweety-logo">
      <svg
        className="sweety-logo__icon"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Sweety heart pulse logo"
      >
        
        <path
          d="M32 54C32 54 7 39 7 22C7 13.5 13.5 7 22 7C26.2 7 30 9.1 32 13C34 9.1 37.8 7 42 7C50.5 7 57 13.5 57 22C57 39 32 54 32 54Z"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        
        <path
          d="M13 31H23L28 22L35 41L40 31H51"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <span className="sweety-logo__text">Sweety</span>
    </div>
  );
}

export default SweetyLogo;