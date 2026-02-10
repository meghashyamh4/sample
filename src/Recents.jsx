import { Copy, Search } from "lucide-react";
import React from "react";

const Recents = ({searchResults}) => {
  return (
    <div className="p-4 flex flex-col gap-1 w-full">
      <h2 className="text-2xl font-bold mb-4">Recent Documents</h2>
      {searchResults?.length === 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              textAlign: "center",
              paddingTop: "64px",
              paddingBottom: "64px",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "64px",
                height: "64px",
                backgroundColor: "#f3f4f6",
                borderRadius: "50%",
                marginBottom: "16px",
              }}
            >
              <Search
                style={{ width: "32px", height: "32px", color: "#9ca3af" }}
              />
            </div>
            <h3
              style={{
                fontSize: "1.25rem",
                fontWeight: "600",
                color: "#111827",
                marginBottom: "8px",
              }}
            >
              No files found
            </h3>
            <p style={{ color: "#6b7280" }}>
              Try uploading some files first or adjust your search
            </p>
          </div>
        </div>
      )}
      {searchResults?.length > 0 && 
      <React.Fragment>
<div className="w-full text-semibold grid grid-cols-5 gap-4 mb-4 border-b-[1px] border-gray-300 pb-2">
        <div className="p-2">File Name</div>
        <div className="p-2">File Type</div>
        <div className="p-2">Size</div>
        <div className="p-2">Last Modified</div>
        <div className="p-2">URL</div>
      </div>

      {searchResults.map((doc) => (
        <div
          key={doc.id}
          className="p-2 w-full text-semibold grid grid-cols-5 gap-4 mb-4"
        >
          <p className="text-xl font-semibold">{doc.fileName}</p>
          <p className="text-xl font-semibold">
            {doc.fileType?.split("/")?.[1]}
          </p>
          <p className="text-xl font-semibold">
            {(doc.fileSize / 1024).toFixed(2)} KB
          </p>
          <p className="text-xl font-semibold">
            {new Date(doc.uploadedAt).toLocaleDateString()}
          </p>
          <div className="flex items-center gap-1">
            <a
              href={doc.s3Url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 underline"
            >
              View Document
            </a>
            <div
              onClick={() => {
                navigator.clipboard.writeText(doc.s3Url);
              }}
              className="h-fit p-2 ml-4 cursor-pointer rounded-full text-black bg-transparent transition-all ease-in hover:bg-gray-200"
            >
              <Copy className=" w-4 h-4  " />
            </div>
          </div>
        </div>
      ))}
      </React.Fragment>
}
    </div>
  );
};

export default Recents;
