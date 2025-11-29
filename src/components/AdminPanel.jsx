import React, { useState } from "react";

export default function AdminPanel({ addResource, requests = [], approve, deny }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    type: "",
    file: null,
    fileType: "",
    fileURL: ""
  });

  // Detect file + type + create preview URL
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (selectedFile) {
      const extension = selectedFile.name.split(".").pop().toLowerCase();

      let detectedType = "Unknown";

      if (extension === "pdf") detectedType = "PDF Document";
      else if (["png", "jpg", "jpeg", "gif"].includes(extension))
        detectedType = "Image File";
      else if (["doc", "docx"].includes(extension))
        detectedType = "Word Document";
      else if (["ppt", "pptx"].includes(extension))
        detectedType = "PowerPoint Presentation";
      else if (["txt"].includes(extension))
        detectedType = "Text File";

      const fileURL = URL.createObjectURL(selectedFile);

      setForm({
        ...form,
        file: selectedFile,
        fileType: detectedType,
        fileURL
      });
    }
  };

  // Submit new resource
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.description || !form.type) {
      alert("Please fill in all fields!");
      return;
    }

    if (!form.file) {
      alert("Please upload a file!");
      return;
    }

    const resourceData = {
      id: Date.now(),
      title: form.title,
      description: form.description,
      type: form.type,
      fileName: form.file.name,
      fileType: form.fileType,
      fileURL: form.fileURL,
      approved: true,
      image:
        "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=400&q=80"
    };

    addResource(resourceData);

    setForm({
      title: "",
      description: "",
      type: "",
      file: null,
      fileType: "",
      fileURL: ""
    });

    document.getElementById("resourceFile").value = "";
  };

  return (
    <section className="admin">
      <div className="admin-header">
        <h2>👑 Admin Panel</h2>
        <p>Manage resources and approve user requests</p>
      </div>

      {/* ADD NEW RESOURCE */}
      <div className="admin-section">
        <h3>Add New Resource</h3>

        <form onSubmit={handleSubmit} className="admin-form">

          {/* Title */}
          <div className="form-group">
            <input
              type="text"
              placeholder="Resource Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <input
              type="text"
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          {/* DROPDOWN TYPE */}
          <div className="form-group">
            <label>Resource Type</label>
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            >
              <option value="">Select a resource type</option>
              <option value="Textbook">Textbook</option>
              <option value="Research Paper">Research Paper</option>
              <option value="Study Guide">Study Guide</option>
              <option value="Lecture Notes">Lecture Notes</option>
              <option value="Video Lecture">Video Lecture</option>
              <option value="Practice Test">Practice Test</option>
            </select>
          </div>

          {/* FILE UPLOAD */}
          <div className="form-group">
            <label>Upload File</label>
            <input
              id="resourceFile"
              type="file"
              onChange={handleFileChange}
            />

            {/* SHOW FILE PREVIEW */}
            {form.file && (
              <div className="uploaded-file-box" style={{ marginTop: "10px" }}>
                <p>
                  📄 <strong>{form.file.name}</strong>
                </p>
                <p>Type: <strong>{form.fileType}</strong></p>

                <div className="request-actions" style={{ marginTop: "10px" }}>

                  {/* View File */}
                  <a
                    href={form.fileURL}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-success"
                  >
                    🔍 View File
                  </a>

                  {/* Download File */}
                  <a
                    href={form.fileURL}
                    download={form.fileName}
                    className="btn-outline"
                  >
                    ⬇ Download
                  </a>

                </div>
              </div>
            )}
          </div>

          <button type="submit" className="btn-primary">
            Add Resource
          </button>
        </form>
      </div>

      {/* PENDING REQUESTS */}
      <div className="admin-section">
        <h3>📥 Pending User Requests</h3>

        {requests.length > 0 ? (
          <div className="requests-grid">
            {requests.map((r) => (
              <div key={r.id} className="request-card">

                <div className="request-header">
                  <h4>{r.title}</h4>
                  <span className="request-type">{r.type}</span>
                </div>

                <p className="request-description">{r.description}</p>

                {r.requestedBy && (
                  <p className="requested-by">Requested by: {r.requestedBy}</p>
                )}

                <div className="request-actions">
                  <button className="btn-success" onClick={() => approve(r.id)}>
                    ✅ Approve
                  </button>

                  <button className="btn-danger" onClick={() => deny(r.id)}>
                    ❌ Deny
                  </button>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="no-requests">
            <p>🎉 No pending requests. All caught up!</p>
          </div>
        )}
      </div>
    </section>
  );
}
