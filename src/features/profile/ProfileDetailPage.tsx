import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { Avatar } from "@/components/ui/Avatar";
import type { FullUserProfile, Platform, ProfileDetailResponse } from "@/types";
import { formatEngagementRate, formatFollowers } from "@/lib/formatters";
import { loadProfileByUsername } from "@/lib/profileLoader";
import { useListStore, useIsInList } from "@/store/useListStore";
import {
  Check,
  Plus,
  ArrowLeft,
  Users,
  TrendingUp,
  FileText,
  Heart,
  MessageCircle,
  Eye,
  Zap,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";

const STAT_ICONS: Record<string, typeof Users> = {
  Followers: Users,
  "Engagement Rate": TrendingUp,
  Posts: FileText,
  "Avg Likes": Heart,
  "Avg Comments": MessageCircle,
  "Avg Views": Eye,
  Engagements: Zap,
};

function StatCard({ label, value }: { label: string; value: string }) {
  const Icon = STAT_ICONS[label] ?? Zap;
  return (
    <div className="stat-card">
      <div className="stat-card-label">
        <Icon size={13} style={{ color: "var(--color-text-muted)" }} />
        <span>{label}</span>
      </div>
      <div className="stat-card-value">
        {value}
      </div>
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="profile-detail-wrap animate-fade-in">
      <div className="profile-detail-header">
        <div className="skeleton" style={{ width: 96, height: 96, borderRadius: "50%", flexShrink: 0 }} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="skeleton" style={{ height: 24, width: "60%", maxWidth: 200 }} />
          <div className="skeleton" style={{ height: 16, width: "40%", maxWidth: 150 }} />
          <div className="skeleton" style={{ height: 16, width: "30%", maxWidth: 100 }} />
          <div className="skeleton" style={{ height: 64, width: "100%", marginTop: 8 }} />
        </div>
      </div>
      <div className="stats-grid" style={{ marginTop: 32 }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="skeleton" style={{ height: 72 }} />
        ))}
      </div>
    </div>
  );
}

export function ProfileDetailPage() {
  const { username } = useParams<{ username: string }>();
  const [searchParams] = useSearchParams();
  const platform = (searchParams.get("platform") ?? "instagram") as Platform;
  const [profileData, setProfileData] = useState<ProfileDetailResponse | null>(
    null
  );
  const [loaded, setLoaded] = useState(false);

  const isInList = useIsInList(username ?? "");
  const addToList = useListStore((s) => s.addToList);
  const removeFromList = useListStore((s) => s.removeFromList);

  useEffect(() => {
    if (!username) return;

    loadProfileByUsername(username)
      .then((data) => setProfileData(data))
      .catch(() => setProfileData(null))
      .finally(() => setLoaded(true));
  }, [username]);

  if (!username) {
    return (
      <Layout>
        <p>Invalid profile</p>
        <Link to="/">Back</Link>
      </Layout>
    );
  }

  if (!loaded) {
    return (
      <Layout title={`@${username}`}>
        <DetailSkeleton />
      </Layout>
    );
  }

  if (!profileData) {
    return (
      <Layout title={`@${username}`}>
        <div className="empty-state animate-fade-in">
          <div className="empty-state-icon-wrap">
            <Users size={48} strokeWidth={1.5} />
          </div>
          <p className="empty-state-title">
            Profile not found
          </p>
          <p className="empty-state-text">
            Detailed data for @{username} is not available.
          </p>
          <Link to="/" className="btn btn-primary no-underline">
            <ArrowLeft size={14} />
            Back to search
          </Link>
        </div>
      </Layout>
    );
  }

  const user: FullUserProfile = profileData.data.user_profile;

  const handleToggleList = () => {
    if (isInList) {
      removeFromList(username);
      toast.info(`Removed @${username} from your list`);
    } else {
      addToList({
        username,
        fullname: user.fullname,
        picture: user.picture,
        platform,
        followers: user.followers,
        is_verified: user.is_verified,
      });
      toast.success(`Added @${username} to your list`);
    }
  };

  const stats: { label: string; value: string }[] = [
    { label: "Followers", value: formatFollowers(user.followers) },
    ...(user.engagement_rate !== undefined
      ? [
          {
            label: "Engagement Rate",
            value: formatEngagementRate(user.engagement_rate),
          },
        ]
      : []),
    ...(user.posts_count !== undefined
      ? [{ label: "Posts", value: user.posts_count.toLocaleString() }]
      : []),
    ...(user.avg_likes !== undefined
      ? [{ label: "Avg Likes", value: formatFollowers(user.avg_likes) }]
      : []),
    ...(user.avg_comments !== undefined
      ? [
          {
            label: "Avg Comments",
            value: formatFollowers(user.avg_comments),
          },
        ]
      : []),
    ...(user.avg_views !== undefined && user.avg_views > 0
      ? [{ label: "Avg Views", value: formatFollowers(user.avg_views) }]
      : []),
    ...(user.engagements !== undefined
      ? [
          {
            label: "Engagements",
            value: formatFollowers(user.engagements),
          },
        ]
      : []),
  ];

  return (
    <Layout title={user.fullname}>
      <Link
        to="/"
        className="back-link"
        style={{ marginBottom: 24, display: "inline-flex" }}
      >
        <ArrowLeft size={14} />
        Back to search
      </Link>

      <div className="profile-detail-wrap animate-fade-in">
        {/* Profile header */}
        <div className="profile-detail-header">
          <Avatar
            src={user.picture}
            alt={`${user.fullname} profile picture`}
            name={user.fullname}
            size="lg"
          />
          <div className="profile-detail-info">
            <div className="profile-detail-name-row">
              <h2 className="profile-detail-username">
                @{user.username ?? username}
              </h2>
              <VerifiedBadge verified={user.is_verified} />
              <span className="profile-detail-platform-badge">
                {platform}
              </span>
            </div>
            <p className="profile-detail-fullname">
              {user.fullname}
            </p>

            {user.description && (
              <p className="profile-detail-description">
                {user.description}
              </p>
            )}

            <div className="profile-detail-actions">
              <button
                onClick={handleToggleList}
                className={`btn ${isInList ? "btn-success" : "btn-primary"}`}
              >
                {isInList ? (
                  <>
                    <Check size={14} />
                    Added to List
                  </>
                ) : (
                  <>
                    <Plus size={14} />
                    Add to List
                  </>
                )}
              </button>

              {user.url && (
                <a
                  href={user.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost no-underline"
                >
                  <ExternalLink size={14} />
                  View on {platform}
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Stats grid */}
        <div className="stats-grid">
          {stats.map((stat) => (
            <StatCard key={stat.label} label={stat.label} value={stat.value} />
          ))}
        </div>
      </div>
    </Layout>
  );
}
