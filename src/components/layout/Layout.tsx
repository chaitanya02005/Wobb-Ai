import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { useListCount } from "@/store/useListStore";
import { Search, List, Sparkles } from "lucide-react";
import { clsx } from "clsx";

interface LayoutProps {
  children: ReactNode;
  title?: string;
}

export function Layout({ children, title }: LayoutProps) {
  const listCount = useListCount();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const isList = location.pathname === "/my-list";

  return (
    <div className="layout-root">
      <header className="layout-header">
        <nav className="layout-nav">
          <Link
            to="/"
            className="logo-link no-underline"
          >
            <Sparkles size={22} style={{ color: "var(--color-primary)" }} />
            <span className="logo-text">Wobb</span>
          </Link>

          <div className="nav-links">
            <Link
              to="/"
              className={clsx("btn btn-ghost no-underline", isHome && "nav-active")}
            >
              <Search size={16} />
              <span className="nav-label">Discover</span>
            </Link>

            <Link
              to="/my-list"
              className={clsx("btn btn-ghost no-underline nav-list-link", isList && "nav-active")}
            >
              <List size={16} />
              <span className="nav-label">My List</span>
              {listCount > 0 && (
                <span className="nav-badge">
                  {listCount}
                </span>
              )}
            </Link>
          </div>
        </nav>
      </header>

      <main className="layout-main">
        {title && (
          <h1 className="page-title animate-fade-in">
            {title}
          </h1>
        )}
        {children}
      </main>

      <footer className="layout-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <Sparkles size={16} style={{ color: "var(--color-primary)" }} />
            <span>Wobb</span>
          </div>
          <p className="footer-text">
            Influencer Discovery Platform · Built with React & TypeScript
          </p>
        </div>
      </footer>
    </div>
  );
}
