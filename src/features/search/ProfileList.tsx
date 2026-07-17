import type { Platform, UserProfileSummary } from "@/types";
import { ProfileCard } from "@/features/search/ProfileCard";
import { SearchX } from "lucide-react";

interface ProfileListProps {
  profiles: UserProfileSummary[];
  platform: Platform;
  searchQuery: string;
}

export function ProfileList({
  profiles,
  platform,
  searchQuery,
}: ProfileListProps) {
  if (profiles.length === 0) {
    return (
      <div className="empty-state animate-fade-in">
        <div className="empty-state-icon-wrap">
          <SearchX size={48} strokeWidth={1.5} />
        </div>
        <p className="empty-state-title">
          No profiles found
        </p>
        <p className="empty-state-text">
          {searchQuery
            ? `No results for "${searchQuery}" on ${platform}`
            : `No data available for ${platform}`}
        </p>
      </div>
    );
  }

  return (
    <div className="profile-grid">
      {profiles.map((profile) => (
        <ProfileCard
          key={profile.user_id}
          profile={profile}
          platform={platform}
        />
      ))}
    </div>
  );
}
