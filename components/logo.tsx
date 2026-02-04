export function LogoMark({ size = "default" }: { size?: "small" | "default" | "large" }) {
  const scale = size === "small" ? 0.6 : size === "large" ? 1.5 : 1
  return (
    <svg
      width={40 * scale}
      height={40 * scale}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8 8C8 5.79 9.79 4 12 4H28C30.21 4 32 5.79 32 8V24C32 26.21 30.21 28 28 28H14L8 34V28V8Z"
        fill="#10B981"
      />
      <path d="M20 10V22" stroke="#1a1a1a" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M14 16H26" stroke="#1a1a1a" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  )
}

export function Wordmark() {
  return (
    <span className="text-xl font-bold">
      <span className="text-[#1a1a1a]">Post</span>
      <span className="text-[#10B981]">care</span>
    </span>
  )
}

export function Logo({ size = "default" }: { size?: "small" | "default" | "large" }) {
  return (
    <span className="flex items-center gap-2">
      <LogoMark size={size} />
      <Wordmark />
    </span>
  )
}
