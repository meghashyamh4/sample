import { useState } from "react";
import { Upload as UploadIcon, File, X } from "lucide-react";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";

function Upload() {
  const { userId, getToken } = useAuth();
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Please select a file first");
      return;
    }

    if (!userId) {
      alert("Please sign in first");
      return;
    }

    try {
      // Simple loading state
      console.log("Uploading file:", selectedFile.name);

      const formData = new FormData();
      formData.append("file", selectedFile);

      // Send to backend - adjust URL as needed
      const response = await axios.post(
        "http://localhost:8080/api/documents/upload",
        formData,
        {
          headers: {
            Authorization: `Bearer ${await getToken()}`,
            "X-User-Id": userId,
          },
        }
      );

      console.log("Upload successful:", response.data);
      alert(
        `File uploaded successfully! Server response: ${JSON.stringify(
          response.data
        )}`
      );
      setSelectedFile(null);
    } catch (error) {
      console.error("Upload failed:", error);
      alert(`Upload failed: ${error.response?.data?.message || error.message}`);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  return (
    <div
      style={{
        minHeight: "calc(100vh - 4rem)",
        background:
          "linear-gradient(135deg, #eff6ff 0%, #ffffff 50%, #ecfeff 100%)",
        padding: "48px 16px",
      }}
    >
      <div
        style={{
          maxWidth: "48rem",
          marginLeft: "auto",
          marginRight: "auto",
          paddingLeft: "16px",
          paddingRight: "16px",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <h1
            style={{
              fontSize: "2.25rem",
              fontWeight: "bold",
              color: "#111827",
              marginBottom: "12px",
            }}
          >
            Upload Your File
          </h1>
          <p
            style={{
              fontSize: "1.125rem",
              color: "#4b5563",
            }}
          >
            Drag and drop or click to select a file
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
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            style={{
              position: "relative",
              border: `3px dashed ${isDragging ? "#3b82f6" : "#d1d5db"}`,
              borderRadius: "0.75rem",
              padding: "48px",
              transition: "all 0.2s ease",
              backgroundColor: isDragging ? "#eff6ff" : "#f9fafb",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              if (!isDragging && !selectedFile) {
                e.currentTarget.style.backgroundColor = "#f3f4f6";
              }
            }}
            onMouseLeave={(e) => {
              if (!isDragging && !selectedFile) {
                e.currentTarget.style.backgroundColor = "#f9fafb";
              }
            }}
          >
            <input
              type="file"
              id="file-input"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                opacity: 0,
                cursor: "pointer",
              }}
              onChange={handleFileChange}
            />

            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "80px",
                  height: "80px",
                  backgroundColor: "#dbeafe",
                  borderRadius: "50%",
                  marginBottom: "24px",
                }}
              >
                <UploadIcon
                  style={{ width: "40px", height: "40px", color: "#2563eb" }}
                />
              </div>

              {!selectedFile ? (
                <>
                  <h3
                    style={{
                      fontSize: "1.25rem",
                      fontWeight: "600",
                      color: "#111827",
                      marginBottom: "8px",
                    }}
                  >
                    Drop your file here
                  </h3>
                  <p style={{ color: "#6b7280", marginBottom: "16px" }}>
                    or click to browse
                  </p>
                  <p style={{ fontSize: "0.875rem", color: "#9ca3af" }}>
                    Supports all file types
                  </p>
                </>
              ) : (
                <div>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      backgroundColor: "#ffffff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "0.5rem",
                      padding: "16px 24px",
                      boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
                    }}
                  >
                    <File
                      style={{
                        width: "32px",
                        height: "32px",
                        color: "#2563eb",
                        marginRight: "16px",
                      }}
                    />
                    <div style={{ textAlign: "left", flex: "1" }}>
                      <p
                        style={{
                          fontWeight: "600",
                          color: "#111827",
                          wordBreak: "break-all",
                          margin: "0 0 4px 0",
                        }}
                      >
                        {selectedFile.name}
                      </p>
                      <p
                        style={{
                          fontSize: "0.875rem",
                          color: "#6b7280",
                          margin: "0",
                        }}
                      >
                        {formatFileSize(selectedFile.size)}
                      </p>
                    </div>
                    <button
                      onClick={handleRemoveFile}
                      style={{
                        marginLeft: "16px",
                        padding: "8px",
                        backgroundColor: "transparent",
                        border: "none",
                        borderRadius: "50%",
                        cursor: "pointer",
                        transition: "background-color 0.2s ease",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.backgroundColor = "#f3f4f6")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.backgroundColor = "transparent")
                      }
                    >
                      <X
                        style={{
                          width: "20px",
                          height: "20px",
                          color: "#6b7280",
                        }}
                      />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {selectedFile && (
            <div
              style={{
                marginTop: "32px",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <button
                onClick={handleUpload}
                style={{
                  padding: "12px 32px",
                  backgroundColor: "#2563eb",
                  color: "#ffffff",
                  fontWeight: "600",
                  borderRadius: "0.5rem",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "1rem",
                  boxShadow:
                    "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#1d4ed8";
                  e.currentTarget.style.boxShadow =
                    "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#2563eb";
                  e.currentTarget.style.boxShadow =
                    "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                Upload File
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Upload;
