import { cn } from "ui/lib/utils";

interface RainbowGradientProps {
  className?: string;
}

export function RainbowGradient({ className }: RainbowGradientProps) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div
        className="absolute -left-1/2 -top-1/2 h-[200%] w-[200%] animate-[gradient-shift_8s_ease-in-out_infinite]"
        style={{
          background: `
            radial-gradient(circle at 20% 20%, rgba(255, 182, 193, 0.4) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 218, 185, 1) 0%, transparent 10%),
            radial-gradient(circle at 40% 80%, rgba(221, 160, 221, 1) 0%, transparent 10%),
            radial-gradient(circle at 70% 60%, rgba(173, 216, 230, 1) 0%, transparent 50%)
          `,
        }}
      />
    </div>
  );
}
