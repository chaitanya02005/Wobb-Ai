import { useCallback, memo } from "react";
import { useNavigate } from "react-router-dom";
import type { Platform, UserProfileSummary } from "@/types";
import { formatFollowers } from "@/lib/formatters";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { Avatar } from "@/components/ui/Avatar";
import { useListStore, useIsInList } from "@/store/useListStore";
import { Check, Plus, Users } from "lucide-react";
import { toast } from "sonner";

/** Returns the best available identifier for a profile */
function getDisplayUsername(profile: UserProfileSummary): string {
  return (
    profile.username ?? profile.handle ?? profile.custom_name ?? profile.user_id
  );
}

interface ProfileCardProps {
  profile: UserProfileSummary;
  platform: Platform;
}

export const ProfileCard = memo(function ProfileCard({
  profile,
  platform,
}: ProfileCardProps) {
  const navigate = useNavigate();
  const displayUsername = getDisplayUsername(profile);
  const isInList = useIsInList(displayUsername);
  const addToList = useListStore((s) => s.addToList);
  const removeFromList = useListStore((s) => s.removeFromList);

  const handleClick = () => {
    navigate(`/profile/${displayUsername}?platform=${platform}`);
  };

  const handleToggleList = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (isInList) {
        removeFromList(displayUsername);
        toast.info(`Removed @${displayUsername} from your list`);
      } else {
        addToList({
          username: displayUsername,
          fullname: profile.fullname,
          picture: profile.picture,
          platform,
          followers: profile.followers,
          is_verified: profile.is_verified,
        });
        toast.success(`Added @${displayUsername} to your list`);
      }
    },
    [isInList, displayUsername, profile, platform, addToList, removeFromList]
  );

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      className="card profile-card animate-fade-in"
    >
      <div className="profile-card-inner">
        <Avatar
          src={profile.picture}
          alt={`${profile.fullname} avatar`}
          name={profile.fullname}
          size="md"
        />

        <div className="profile-card-info">
          <div className="profile-card-name-row">
            <span className="profile-card-username">
              @{displayUsername}
            </span>
            <VerifiedBadge verified={profile.is_verified} />
          </div>
          <p className="profile-card-fullname">
            {profile.fullname}
          </p>
          <div className="profile-card-followers">
            <Users size={12} style={{ color: "var(--color-text-muted)" }} />
            <span className="profile-card-followers-count">
              {formatFollowers(profile.followers)}
            </span>
          </div>
        </div>

        <button
          onClick={handleToggleList}
          className={`btn ${isInList ? "btn-success" : "btn-primary"}`}
        >
          {isInList ? (
            <>
              <Check size={14} />
              Added
            </>
          ) : (
            <>
              <Plus size={14} />
              Add
            </>
          )}
        </button>
      </div>
    </div>
  );
});
