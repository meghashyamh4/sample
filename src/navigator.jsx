import { Link, useLocation } from "react-router-dom";
import { Search, Upload } from "lucide-react";
import { useClerk } from "@clerk/clerk-react";

function Navigation() {
  const location = useLocation();
  const { signOut } = useClerk();
  const isActive = (path) => location.pathname === path;

  const linkBaseStyle = {
    display: "inline-flex",
    alignItems: "center",
    padding: "0 24px",
    paddingTop: "4px",
    borderBottomWidth: "2px",
    borderBottomStyle: "solid",
    fontSize: "0.875rem",
    fontWeight: "500",
    transition: "color 0.2s ease, border-color 0.2s ease",
    textDecoration: "none",
  };

  return (
    <div className="px-8 py-2 flex justify-between items-center w-full shadow-lg mb-4">
      <nav className="justify-self-center w-full">
        <div
          style={{
            maxWidth: "72rem",
            marginLeft: "auto",
            marginRight: "auto",
            paddingLeft: "16px",
            paddingRight: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "32px",
              height: "64px",
            }}
          >
            <Link
              to="/upload"
              style={{
                ...linkBaseStyle,
                borderBottomColor: isActive("/upload")
                  ? "#3b82f6"
                  : "transparent",
                color: isActive("/upload") ? "#2563eb" : "#6b7280",
                ":hover": {
                  color: isActive("/upload") ? "#2563eb" : "#374151",
                  borderBottomColor: isActive("/upload")
                    ? "#3b82f6"
                    : "#d1d5db",
                },
              }}
              onMouseEnter={(e) => {
                if (!isActive("/upload")) {
                  e.currentTarget.style.color = "#374151";
                  e.currentTarget.style.borderBottomColor = "#d1d5db";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive("/upload")) {
                  e.currentTarget.style.color = "#6b7280";
                  e.currentTarget.style.borderBottomColor = "transparent";
                }
              }}
            >
              <Upload
                style={{ width: "20px", height: "20px", marginRight: "8px" }}
              />
              Upload
            </Link>
            <Link
              to="/search"
              style={{
                ...linkBaseStyle,
                borderBottomColor: isActive("/search")
                  ? "#3b82f6"
                  : "transparent",
                color: isActive("/search") ? "#2563eb" : "#6b7280",
                ":hover": {
                  color: isActive("/search") ? "#2563eb" : "#374151",
                  borderBottomColor: isActive("/search")
                    ? "#3b82f6"
                    : "#d1d5db",
                },
              }}
              onMouseEnter={(e) => {
                if (!isActive("/search")) {
                  e.currentTarget.style.color = "#374151";
                  e.currentTarget.style.borderBottomColor = "#d1d5db";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive("/search")) {
                  e.currentTarget.style.color = "#6b7280";
                  e.currentTarget.style.borderBottomColor = "transparent";
                }
              }}
            >
              <Search
                style={{ width: "20px", height: "20px", marginRight: "8px" }}
              />
              Search
            </Link>
          </div>
        </div>
      </nav>
      <button
        type="button"
        className="h-fit px-4 py-2 bg-red-600 hover:bg-red-500 transition-all ease-in-out text-white"
        onClick={() => signOut({ redirectUrl: "/sign-in" })}
      >
        Logout
      </button>
    </div>
  );
}

export default Navigation;
