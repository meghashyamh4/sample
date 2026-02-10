import { useEffect, useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import Recents from "./Recents";
import axios from "axios";

function Search() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const recentCaller = async (type = "default") => {
    if (type === "default") {
      const response = await axios.get(
        "http://localhost:8080/api/documents/recent",
      );
      setSearchResults(response.data);
    } else {
      const response = await axios.post(
        `http://localhost:8080/api/documents/search`,
        { query: searchQuery },
        {
          "Content-Type": "application/json",
        },
      );
      setSearchResults(response.data);
    }
  };

  useEffect(() => {
    console.log("Search Results:", searchResults);
  }, [searchResults]);

  useEffect(() => {
    recentCaller("default");
  }, []);

  const handleSearch = (event) => {
    event.preventDefault();
    console.log("Searching for:", searchQuery);
    recentCaller("search");
  };

  // Main container styles
  const containerStyle = {
    minHeight: "calc(100vh - 4rem)",
    background:
      "linear-gradient(135deg, #ecfeff 0%, #ffffff 50%, #f0f9ff 100%)",
    padding: "48px 16px",
    boxSizing: "border-box",
    height: "100%",
  };

  // Responsive padding
  const responsiveStyle = {
    paddingLeft: "16px",
    paddingRight: "16px",
  };

  // For larger screens
  if (window.innerWidth >= 640) {
    responsiveStyle.paddingLeft = "24px";
    responsiveStyle.paddingRight = "24px";
  }
  if (window.innerWidth >= 1024) {
    responsiveStyle.paddingLeft = "32px";
    responsiveStyle.paddingRight = "32px";
  }

  return (
    <div style={containerStyle}>
      <div
        style={{
          maxWidth: "64rem",
          margin: "0 auto",
          ...responsiveStyle,
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <h1
            style={{
              fontSize: "2.25rem",
              fontWeight: "bold",
              color: "#111827",
              marginBottom: "12px",
              lineHeight: "1.2",
            }}
          >
            Search Files
          </h1>
          <p
            style={{
              fontSize: "1.125rem",
              color: "#4b5563",
              lineHeight: "1.6",
            }}
          >
            Find your uploaded files quickly
          </p>
        </div>

        <div
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "1rem",
            boxShadow:
              "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
            padding: "32px",
            border: "1px solid #f3f4f6",
          }}
        >
          <form onSubmit={handleSearch} style={{ marginBottom: "32px" }}>
            <div style={{ position: "relative" }}>
              <SearchIcon
                style={{
                  position: "absolute",
                  left: "16px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: "20px",
                  height: "20px",
                  color: "#9ca3af",
                }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by filename or content......"
                style={{
                  width: "100%",
                  paddingLeft: "48px",
                  paddingRight: "16px",
                  paddingTop: "16px",
                  paddingBottom: "16px",
                  border: "1px solid #d1d5db",
                  borderRadius: "0.75rem",
                  color: "#111827",
                  fontSize: "1rem",
                  boxSizing: "border-box",
                }}
              />
              <button
                type="submit"
                style={{
                  position: "absolute",
                  right: "8px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  padding: "8px 24px",
                  backgroundColor: "#2563eb",
                  color: "#ffffff",
                  fontWeight: "600",
                  borderRadius: "0.5rem",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "1rem",
                  transition: "background-color 0.2s ease",
                }}
                onMouseEnter={(e) =>
                  (e.target.style.backgroundColor = "#1d4ed8")
                }
                onMouseLeave={(e) =>
                  (e.target.style.backgroundColor = "#2563eb")
                }
              >
                Search
              </button>
            </div>
          </form>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              marginBottom: "24px",
              paddingBottom: "24px",
              borderBottom: "1px solid #e5e7eb",
            }}
          ></div>
          <Recents searchResults={searchResults} />
        </div>
      </div>
    </div>
  );
}

export default Search;
