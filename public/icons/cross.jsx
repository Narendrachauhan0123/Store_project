
export default function Cross({  width, height }) {
  return (
      <svg
        width={width}
        height={height}
        viewBox="0 0 6 7"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M1 6L5.33333 1"
          stroke="#170F49"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.33333 6L1 1"
          stroke="#170F49"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
  );
}
