interface MTechLogoMarkProps {
  className?: string;
}

export function MTechLogoMark({ className = 'w-8 h-8' }: MTechLogoMarkProps) {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left wing in white & lime geometric fold matching MTech Club Lagos mark */}
      <path d="M6 6L28 24L22 30L12 22V38L28 26L32 31L6 50V6Z" fill="#65E828" />
      <path d="M6 6L12 11V44L6 50V6Z" fill="#FFFFFF" />
      {/* Right wing */}
      <path d="M58 6L36 24L42 30L52 22V38L36 26L32 31L58 50V6Z" fill="#FFFFFF" />
      <path d="M36 26L58 50L49 48L32 30L36 26Z" fill="#65E828" />
    </svg>
  );
}
