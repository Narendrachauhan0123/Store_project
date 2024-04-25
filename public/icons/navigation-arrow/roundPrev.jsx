export default function RoundPrev({ className }) {
  return (
    <svg
      className={className}
      width={21}
      height={21}
      viewBox="0 0 21 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="10.5" cy="10.5" r="10.5" fill="#F3F9FB" />
      <circle
        cx="10.5"
        cy="10.5"
        r="6.5"
        stroke="white"
        strokeOpacity="0.5"
        strokeWidth="8"
      />
      <path
        d="M11.3547 8.79068L9.64543 10.5L11.3547 12.2093"
        stroke="#008ECC"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
