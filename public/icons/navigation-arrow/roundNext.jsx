export default function RoundNext({ className }) {
  return (
    <svg
      className={className}
      width="21"
      height="21"
      viewBox="0 0 21 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="10.5"
        cy="10.5"
        r="10.5"
        transform="rotate(-180 10.5 10.5)"
        fill="#F3F9FB"
      />
      <circle
        cx="10.5"
        cy="10.5"
        r="6.5"
        transform="rotate(-180 10.5 10.5)"
        stroke="white"
        strokeOpacity="0.5"
        strokeWidth="8"
      />
      <path
        d="M9.64526 12.2093L11.3546 10.5L9.64526 8.79071"
        stroke="#008ECC"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
