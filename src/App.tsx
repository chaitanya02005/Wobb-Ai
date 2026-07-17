import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import { SearchPage } from "@/features/search/SearchPage";
import { NotFoundPage } from "@/components/layout/NotFoundPage";

const ProfileDetailPage = lazy(() =>
  import("@/features/profile/ProfileDetailPage").then((m) => ({
    default: m.ProfileDetailPage,
  }))
);

const MyListPage = lazy(() =>
  import("@/features/list/MyListPage").then((m) => ({ default: m.MyListPage }))
);

function App() {
  return (
    <BrowserRouter>
      <Toaster position="bottom-right" richColors />
      <Suspense
        fallback={
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100svh" }}>
            <div style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              border: "3px solid var(--color-border)",
              borderTopColor: "var(--color-primary)",
              animation: "spin 0.7s linear infinite",
            }} />
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route
            path="/profile/:username"
            element={<ProfileDetailPage />}
          />
          <Route path="/my-list" element={<MyListPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
