import { useMemo } from "react";
import { Layout } from "@/components/layout/Layout";
import { useListStore, useListItemsRecord } from "@/store/useListStore";
import { formatFollowers } from "@/lib/formatters";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { Avatar } from "@/components/ui/Avatar";
import { Trash2, ArrowLeft, ListChecks } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

export function MyListPage() {
  const itemsRecord = useListItemsRecord();
  const items = useMemo(() => Object.values(itemsRecord), [itemsRecord]);
  const removeFromList = useListStore((s) => s.removeFromList);
  const clearList = useListStore((s) => s.clearList);
  const navigate = useNavigate();

  return (
    <Layout title="My List">
      <div className="my-list-container">
        <div className="my-list-header">
          <div>
            <Link
              to="/"
              className="back-link"
            >
              <ArrowLeft size={14} />
              Back to search
            </Link>
            <p className="my-list-count">
              {items.length} {items.length === 1 ? "profile" : "profiles"}{" "}
              saved
            </p>
          </div>
          {items.length > 0 && (
            <button
              onClick={() => {
                if (window.confirm("Remove all profiles from your list?")) {
                  clearList();
                  toast.info("List cleared");
                }
              }}
              className="btn btn-danger-outline"
            >
              <Trash2 size={14} />
              Clear all
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="empty-state animate-fade-in">
            <div className="empty-state-icon-wrap">
              <ListChecks size={48} strokeWidth={1.5} />
            </div>
            <p className="empty-state-title">
              Your list is empty
            </p>
            <p className="empty-state-text">
              Add influencers from the search page to build your curated list.
            </p>
            <Link to="/" className="btn btn-primary no-underline">
              Browse influencers
            </Link>
          </div>
        ) : (
          <div className="my-list-items">
            {items.map((item, index) => (
              <div
                key={item.username}
                className="card my-list-item animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() =>
                  navigate(
                    `/profile/${item.username}?platform=${item.platform}`
                  )
                }
              >
                <div className="my-list-item-inner">
                  <Avatar
                    src={item.picture}
                    alt={`${item.fullname} avatar`}
                    name={item.fullname}
                    size="sm"
                  />
                  <div className="my-list-item-info">
                    <div className="my-list-item-name-row">
                      <span className="my-list-item-username">
                        @{item.username}
                      </span>
                      <VerifiedBadge verified={item.is_verified} />
                    </div>
                    <p className="my-list-item-meta">
                      {item.fullname}
                      <span className="my-list-item-separator">·</span>
                      {formatFollowers(item.followers)} followers
                      <span className="my-list-item-separator">·</span>
                      <span className="my-list-item-platform">{item.platform}</span>
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFromList(item.username);
                      toast.info(`Removed @${item.username}`);
                    }}
                    className="btn btn-ghost my-list-item-remove"
                    aria-label={`Remove ${item.fullname} from list`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
