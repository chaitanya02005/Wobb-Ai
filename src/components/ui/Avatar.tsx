import { useState, useCallback } from "react";

interface AvatarProps {
  src: string;
  alt: string;
  name: string;
  size?: "sm" | "md" | "lg";
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

/** Deterministic hue from a string (0–360). */
function hashHue(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash) % 360;
}

const SIZE_MAP = {
  sm: { wh: 40, fontSize: 14 },
  md: { wh: 48, fontSize: 16 },
  lg: { wh: 96, fontSize: 32 },
} as const;

const BORDER = {
  sm: "2px solid var(--color-border)",
  md: "2px solid var(--color-border)",
  lg: "4px solid var(--color-border)",
} as const;

export function Avatar({ src, alt, name, size = "md" }: AvatarProps) {
  const [imgError, setImgError] = useState(false);
  const { wh, fontSize } = SIZE_MAP[size];
  const hue = hashHue(name);
  const handleError = useCallback(() => setImgError(true), []);

  const sharedStyle: React.CSSProperties = {
    width: wh,
    height: wh,
    minWidth: wh,
    borderRadius: "50%",
    border: BORDER[size],
  };

  if (imgError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={{
          ...sharedStyle,
          background: `linear-gradient(135deg, hsl(${hue}, 65%, 55%), hsl(${hue + 30}, 65%, 45%))`,
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize,
          fontWeight: 600,
          letterSpacing: "0.5px",
          userSelect: "none",
        }}
      >
        {getInitials(name) || "?"}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={handleError}
      loading="lazy"
      referrerPolicy="no-referrer"
      crossOrigin="anonymous"
      style={{ ...sharedStyle, objectFit: "cover" }}
    />
  );
}
