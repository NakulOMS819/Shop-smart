

export default function Star({ onRate, filled, onHoverIn, onHoverOut }: any) {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();   // 👈 prevent bubbling to Card
    onRate();
  };
  return (
    <span onClick={handleClick} style={{ cursor: "pointer" }} onMouseEnter={onHoverIn} onMouseLeave={onHoverOut}>
      {filled ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="#FFD700"
          viewBox="0 0 24 24"
          width="24"
          height="24"
        >
          <path d="M12 .587l3.668 7.568L24 9.423l-6 5.847L19.335 24 12 19.897 4.665 24 6 15.27 0 9.423l8.332-1.268z" />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          stroke="#FFD700"
          strokeWidth="2"
          viewBox="0 0 24 24"
          width="24"
          height="24"
        >
          <path d="M12 2l3.09 6.26 6.91 1-5 4.87 1.18 6.87L12 17.27l-6.18 3.73L7 14.13l-5-4.87 6.91-1z" />
        </svg>
      )}
    </span>
  );
}