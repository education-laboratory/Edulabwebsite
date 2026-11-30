import { useState } from 'react';

interface MemberPortraitProps {
  name: string;
  photo?: string;
  size?: 'card' | 'detail';
}

function getInitials(name: string): string {
  const cleaned = name
    .replace(/^(Dr\.|Prof\.|Mr\.|Ms\.|Mrs\.)\s+/i, '')
    .replace(/\s*\([^)]*\)\s*/g, '')
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'EL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function MemberPortrait({ name, photo, size = 'card' }: MemberPortraitProps) {
  const [imgError, setImgError] = useState(false);
  const initials = getInitials(name);
  const showImage = Boolean(photo && photo.trim().length > 0 && !imgError);

  const containerDimensions =
    size === 'detail'
      ? 'h-32 w-32 sm:h-40 sm:w-40 text-3xl sm:text-4xl'
      : 'aspect-[4/3] w-full text-4xl';

  if (showImage) {
    return (
      <div
        className={`relative overflow-hidden border border-[#E5DFD3] bg-[#F4F0E8] ${containerDimensions}`}
      >
        <img
          src={photo}
          alt={`Portrait of ${name}`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      aria-label={`Portrait monogram for ${name}`}
      className={`relative flex items-center justify-center overflow-hidden border border-[#E5DFD3] bg-[#14532D] text-[#FBF9F5] select-none ${containerDimensions}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 border border-[#FBF9F5]/20"
      />
      <span className="font-serif font-medium tracking-wider">{initials}</span>
    </div>
  );
}
