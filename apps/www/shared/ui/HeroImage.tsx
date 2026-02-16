import { CssColorIcon, JavascriptColorIcon, ReactColorIcon, TypescriptColorIcon, VanillaColorIcon } from "ui/icons";

import { Logo } from "~/shared/ui/Logo";

const levels = {
  1: 120,
  2: 240,
  3: 360,
};

export function HeroImage() {
  return (
    <div className="relative flex-grow flex-col items-center justify-center gap-8 bg-[length:200%_200%] bg-center bg-no-repeat sm:flex">
      <Logo className="relative z-50 size-12" />
      <div className="absolute opacity-0 sm:opacity-100">
        <div className="relative grid size-[450px] place-items-center sm:size-[980px]">
          <svg className="overflow-visible" width="100%" height="100%" viewBox="0 0 980 980">
            {Object.keys(levels).map((level) => (
              <circle
                key={level}
                cx={490}
                cy={490}
                r={levels[level as unknown as keyof typeof levels]}
                fill="none"
                strokeDasharray="4 4"
                className="stroke-border sm:stroke-border stroke-[3px] sm:stroke-[1px]"
                opacity={1}
              />
            ))}
          </svg>
        </div>
        <div className="absolute inset-0 grid place-items-center">
          <OrbitingItem level={1} angleOffset={0} icon={<VanillaColorIcon />} />
          <OrbitingItem level={2} angleOffset={60} icon={<CssColorIcon />} />
          <OrbitingItem level={3} angleOffset={0} icon={<JavascriptColorIcon />} />
          <OrbitingItem level={3} angleOffset={120} icon={<TypescriptColorIcon />} />
          <OrbitingItem level={3} angleOffset={240} icon={<ReactColorIcon />} />
        </div>
      </div>
    </div>
  );
}

type OrbitingItemProps = {
  level: keyof typeof levels;
  angleOffset: number;
  icon?: React.ReactNode;
};

export const OrbitingItem = (props: OrbitingItemProps) => {
  const { angleOffset, icon, level } = props;

  return (
    <div
      key={level}
      data-level={level}
      className="relative grid size-full place-items-center will-change-transform [grid-column:1/2] [grid-row:1/2]"
    >
      <div
        className="translate-z-0 animate-revolve translate-x-(--x) translate-y-(--y) size-9 rounded-full will-change-[transform] [animation-duration:50s] [animation-play-state:paused] [grid-area:1/1] sm:size-9 sm:w-9 sm:[animation-play-state:running]"
        style={
          {
            "--level": level,
            "--angle": "0deg",
            "--angle-offset": `${angleOffset}deg`,
            "--x-amplitude": `calc(${levels[level]}px)`,
            "--y-amplitude": `calc(${levels[level]}px)`,
            "--x": "calc(cos(var(--angle) + var(--angle-offset)) * var(--x-amplitude))",
            "--y": "calc(sin(var(--angle) + var(--angle-offset)) * var(--y-amplitude))",
          } as React.CSSProperties
        }
      >
        <div className="translate-z-0 ring-border bg-background flex size-full scale-[calc(80%+var(--level)*8%)] items-center justify-center overflow-hidden rounded-full p-2 ring-2 transition-all duration-500 sm:ring-1">
          <div className="relative grid size-full grid-cols-1 place-items-center" style={{ opacity: 1 }}>
            <div className="flex size-full items-center justify-center text-2xl [grid-column:1/2] [grid-row:1/2]">
              {icon || "📦"}
            </div>
            <span className="sr-only">Box</span>
          </div>
        </div>
      </div>
    </div>
  );
};
