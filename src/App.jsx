import { useState, useEffect } from "react";

const validateFile = (file) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  const maxSizeInBytes = 5 * 1024 * 1024;
  if (!allowedTypes.includes(file.type))
    return "Please select an image file (JPEG, PNG, WebP, or GIF)";
  if (file.size > maxSizeInBytes)
    return `File too large. Max is 5MB. Yours is ${(file.size / (1024 * 1024)).toFixed(2)}MB`;
  return null;
};

function ImageUpload({ onUpload }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl]     = useState(null);
  const [error, setError]               = useState("");

  useEffect(() => () => { if (previewUrl) URL.revokeObjectURL(previewUrl); }, [previewUrl]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setError("");
    const err = validateFile(file);
    if (err) { setError(err); setSelectedFile(null); setPreviewUrl(null); return; }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedFile) { setError("Please select an image first"); return; }
    const formData = new FormData();
    formData.append("image", selectedFile);
    if (onUpload) onUpload(formData);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleFileChange} />
      {error && <p style={{ color: "red", margin: 0 }}>{error}</p>}
      {previewUrl && (
        <div>
          <p style={{ margin: "0 0 6px 0", fontWeight: "bold" }}>Preview:</p>
          <img src={previewUrl} alt="Preview"
            style={{ width: "200px", height: "200px", objectFit: "cover", borderRadius: "8px" }} />
        </div>
      )}
      <button type="submit" disabled={!selectedFile || !!error}
        style={{ padding: "8px 16px", cursor: !selectedFile || !!error ? "not-allowed" : "pointer" }}>
        Upload Image
      </button>
    </form>
  );
}

export default function App() {
  const handleUpload = (formData) => {
    console.log("FormData ready:", formData.get("image"));
    alert(`Ready to upload: ${formData.get("image").name}`);
  };
  return (
    <div style={{ maxWidth: "480px", margin: "60px auto", fontFamily: "sans-serif", padding: "24px",
      border: "1px solid #e2e8f0", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}>
      <h1 style={{ marginTop: 0 }}>SnapDrop Upload</h1>
      <p style={{ color: "#64748b" }}>Select an image (JPEG, PNG, WebP, GIF · max 5MB)</p>
      <ImageUpload onUpload={handleUpload} />
    </div>
  );
}