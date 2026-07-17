import type { Platform } from "@/types";
import { Camera, Play, Music2, Search } from "lucide-react";

interface PlatformFilterProps {
  selected: Platform;
  onChange: (p: Platform) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const PLATFORMS: { key: Platform; label: string; icon: typeof Camera }[] = [
  { key: "instagram", label: "Instagram", icon: Camera },
  { key: "youtube", label: "YouTube", icon: Play },
  { key: "tiktok", label: "TikTok", icon: Music2 },
];

export function PlatformFilter({
  selected,
  onChange,
  searchQuery,
  onSearchChange,
}: PlatformFilterProps) {
  return (
    <div className="platform-filter-bar">
      <div className="platform-filter-pills">
        {PLATFORMS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => onChange(key)}
            aria-pressed={selected === key}
            className="platform-pill"
          >
            <Icon size={14} />
            {label}
          </button>
        ))}
      </div>

      <div className="search-input-wrap">
        <Search
          size={16}
          className="search-input-icon"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by name or username…"
          aria-label="Search influencers"
          className="search-input"
        />
      </div>
    </div>
  );
}
