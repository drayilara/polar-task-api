interface CornerDecorationProps {
  position: 'top-left' | 'bottom-right';
}

export function CornerDecoration({ position }: CornerDecorationProps) {
  // Position decorations exactly at line intersections
  // Lines are at left-8 (32px), md:left-16 (64px), lg:left-24 (96px)
  // SVG is 24x24, center at 12px, so subtract 12 from line position
  const positionClasses = position === 'top-left'
    ? 'left-[20px] md:left-[52px] lg:left-[84px] -top-3'
    : 'right-[20px] md:right-[52px] lg:right-[84px] -bottom-3 rotate-180';

  return (
    <div className={`absolute ${positionClasses} w-6 h-6 z-10`}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 14.5C12.2761 14.5 12.5 14.7239 12.5 15V23C12.5 23.2761 12.2761 23.5 12 23.5C11.7239 23.5 11.5 23.2761 11.5 23V15C11.5 14.7239 11.7239 14.5 12 14.5Z" fill="#475569"/>
        <path d="M9 11.5C9.27614 11.5 9.5 11.7239 9.5 12C9.5 12.2761 9.27614 12.5 9 12.5H1C0.723858 12.5 0.5 12.2761 0.5 12C0.5 11.7239 0.723858 11.5 1 11.5H9Z" fill="#475569"/>
        <path d="M23 11.5C23.2761 11.5 23.5 11.7239 23.5 12C23.5 12.2761 23.2761 12.5 23 12.5H15C14.7239 12.5 14.5 12.2761 14.5 12C14.5 11.7239 14.7239 11.5 15 11.5H23Z" fill="#475569"/>
        <path d="M12 0.5C12.2761 0.5 12.5 0.723858 12.5 1V9C12.5 9.27614 12.2761 9.5 12 9.5C11.7239 9.5 11.5 9.27614 11.5 9V1C11.5 0.723858 11.7239 0.5 12 0.5Z" fill="#475569"/>
      </svg>
    </div>
  );
}
