

interface LogoProps {
  onClick: () => void;
  dark?: boolean;
}

export function Logo({ onClick, dark = false }: LogoProps) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2.5 group focus:outline-none"
      aria-label="SigFig Calculator Home"
    >
    <img
  src="/images/logo.webp"
  alt="SigFigLab Logo"
  className="h-9 w-9 rounded-xl object-contain "
/>
      <div className="flex flex-col text-left">
        <span
          className={`text-[19px] font-semibold tracking-[-.03em] ${
            dark ? "text-white" : "text-[#102e50]"
          }`}
        >
          SigFig<span className="text-[#2f75bd]">Lab</span>
        </span>
      </div>
    </button>
  );
}
