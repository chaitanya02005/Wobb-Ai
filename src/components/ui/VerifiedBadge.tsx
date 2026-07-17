import { BadgeCheck } from "lucide-react";

interface VerifiedBadgeProps {
  verified: boolean;
}

export function VerifiedBadge({ verified }: VerifiedBadgeProps) {
  if (!verified) return null;
  return (
    <BadgeCheck
      size={15}
      className="inline-block ml-1 align-text-bottom"
      style={{ color: "var(--color-primary)" }}
      aria-label="Verified account"
    />
  );
}
