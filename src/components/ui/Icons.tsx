// Pictogrammes repris de la maquette, toujours décoratifs.

function Stroke({ size, width, d }: { size: number; width: number; d: string }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      className="flex-none"
    >
      <path d={d} />
    </svg>
  );
}

export const ArrowIcon = () => <Stroke size={18} width={1.8} d="M2 9h13M10 4l5 5-5 5" />;
export const ChevronLeftIcon = () => <Stroke size={22} width={2} d="M14 4l-7 7 7 7" />;
export const ChevronRightIcon = () => <Stroke size={22} width={2} d="M8 4l7 7-7 7" />;
export const CloseIcon = () => <Stroke size={22} width={2} d="M5 5l12 12M17 5L5 17" />;

export function PauseIcon() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" />
    </svg>
  );
}

export function PlayIcon({ size = 16 }: { size?: 16 | 24 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox={size === 16 ? '0 0 16 16' : '0 0 22 22'}
      fill="currentColor"
    >
      <path d={size === 16 ? 'M4 2l10 6-10 6z' : 'M6 3l13 8-13 8z'} />
    </svg>
  );
}
