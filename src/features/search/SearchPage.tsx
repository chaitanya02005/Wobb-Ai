import { useMemo } from "react";
import { Layout } from "@/components/layout/Layout";
import { PlatformFilter } from "@/features/search/PlatformFilter";
import { ProfileList } from "@/features/search/ProfileList";
import { useSearchStore } from "@/store/useSearchStore";
import { extractProfiles, filterProfiles } from "@/lib/dataHelpers";

export function SearchPage() {
  const platform = useSearchStore((s) => s.platform);
  const searchQuery = useSearchStore((s) => s.searchQuery);
  const setPlatform = useSearchStore((s) => s.setPlatform);
  const setSearchQuery = useSearchStore((s) => s.setSearchQuery);

  const allProfiles = useMemo(() => extractProfiles(platform), [platform]);
  const filtered = useMemo(
    () => filterProfiles(allProfiles, searchQuery),
    [allProfiles, searchQuery]
  );

  return (
    <Layout title="Discover Influencers">
      <p className="page-subtitle">
        Find and save top creators across Instagram, YouTube, and TikTok
      </p>

      <div className="search-section">
        <PlatformFilter
          selected={platform}
          onChange={setPlatform}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
      </div>

      <p className="result-count">
        Showing {filtered.length} of {allProfiles.length} profiles on{" "}
        <span className="result-count-platform">{platform}</span>
      </p>

      <ProfileList
        profiles={filtered}
        platform={platform}
        searchQuery={searchQuery}
      />
    </Layout>
  );
}
