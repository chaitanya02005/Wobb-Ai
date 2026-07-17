import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { Home, SearchX } from "lucide-react";

export function NotFoundPage() {
  return (
    <Layout>
      <div className="empty-state animate-fade-in" style={{ paddingTop: 80 }}>
        <div className="empty-state-icon-wrap">
          <SearchX size={56} strokeWidth={1.5} />
        </div>
        <p
          style={{
            fontSize: "3rem",
            fontWeight: 700,
            color: "var(--color-border)",
            margin: "0 0 4px",
          }}
        >
          404
        </p>
        <p className="empty-state-title">
          Page not found
        </p>
        <p className="empty-state-text">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className="btn btn-primary no-underline">
          <Home size={14} />
          Back to home
        </Link>
      </div>
    </Layout>
  );
}
