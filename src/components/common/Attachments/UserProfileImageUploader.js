

import React, { useRef, useState, useEffect } from "react";
import { Pencil, Trash2, Download } from "lucide-react";
import "./UserProfileImageUpload.scss";
import { cloudinaryConfig } from "@/configs/cludinaryConfig";

export const UserProfileImageUpload = ({
  formData,
  setFormData,
  fieldName,
  setError,
  multiple = false,
  existingFiles = [],
  onFilesChange,
  disabled,
}) => {
  const fileInputRef = useRef(null);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const isValidImageUrl = (url) => {
    return typeof url === "string" && url.startsWith("http") && /\.(jpg|jpeg|png|gif)$/i.test(url);
  };

  useEffect(() => {
    const initialFiles =
      Array.isArray(existingFiles) && existingFiles.length > 0
        ? existingFiles.filter(isValidImageUrl)
        : Array.isArray(formData?.[fieldName])
        ? formData[fieldName].filter(isValidImageUrl)
        : [];
    setPreviewUrls(initialFiles);
  }, [existingFiles, formData, fieldName]);

  const handleFileSelect = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    setUploading(true);
    setProgress(0);

    try {
      const uploadPromises = files.map(async (file, index) => {
        const tempPreviewUrl = URL.createObjectURL(file);
        setPreviewUrls((prev) => {
          const newUrls = multiple ? [...prev, tempPreviewUrl] : [tempPreviewUrl];
          return newUrls;
        });

        const data = new FormData();
        data.append("file", file);
        data.append("upload_preset", cloudinaryConfig.uploadPreset);

        return new Promise((resolve, reject) => {
          const xhr = new XMLHttpRequest();
          xhr.open(
            "POST",
            `https://api.cloudinary.com/v1_1/${cloudinaryConfig.cloudName}/image/upload`
          );
          xhr.upload.onprogress = (event) => {
            if (event.lengthComputable) {
              const percent = Math.round((event.loaded * 100) / event.total);
              setProgress((prev) => Math.max(prev, percent / files.length));
            }
          };
          xhr.onload = () => {
            if (xhr.status === 200) {
              const result = JSON.parse(xhr.responseText);
              resolve(result.secure_url);
            } else {
              reject(new Error(`Upload failed: ${xhr.statusText}`));
            }
          };
          xhr.onerror = () => reject(new Error("Upload failed"));
          xhr.send(data);
        });
      });

      const uploadedUrls = await Promise.all(uploadPromises);
      const newUrls = multiple
        ? [...previewUrls.filter((url) => !url.startsWith("blob:")), ...uploadedUrls]
        : uploadedUrls;


      setPreviewUrls(newUrls);
      setFormData((prev) => ({
        ...prev,
        [fieldName]: newUrls,
      }));
      if (onFilesChange) {
        onFilesChange(newUrls);
      }
    } catch (err) {
      setError?.({ [fieldName]: `Upload failed: ${err.message}` });
      setPreviewUrls(formData[fieldName]?.filter(isValidImageUrl) || []);
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = (index) => {
    const updatedUrls = previewUrls.filter((_, i) => i !== index);
    setPreviewUrls(updatedUrls);
    setFormData((prev) => ({
      ...prev,
      [fieldName]: updatedUrls,
    }));
    if (onFilesChange) {
      onFilesChange(updatedUrls);
    }
  };

  return (
    <div className="profile-avatar">
      {previewUrls.length === 0 && (
        <div className="avatar-wrapper">
          <button
            className="choose-file-btn"
            onClick={() => fileInputRef.current.click()}
            disabled={uploading || disabled}
          >
            Choose File
          </button>
        </div>
      )}
      <div className="flex flex-wrap gap-4">
        {previewUrls.map((url, index) => (
          <div key={index} className="avatar-wrapper">
            {uploading && (
              <svg className="progress-ring" width="70" height="70">
                <circle className="progress-ring-bg" cx="35" cy="35" r="32" strokeWidth="6" />
                <circle
                  className="progress-ring-bar"
                  cx="35"
                  cy="35"
                  r="32"
                  strokeWidth="6"
                  strokeDasharray={2 * Math.PI * 32}
                  strokeDashoffset={
                    2 * Math.PI * 32 - (progress / 100) * (2 * Math.PI * 32)
                  }
                />
                <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="progress-text">
                  {Math.round(progress)}%
                </text>
              </svg>
            )}
            {isValidImageUrl(url) ? (
              <img
                src={url}
                alt={`Preview ${index}`}
                className="avatar-img"
                onError={() => console.error("Image load error:", url)}
              />
            ) : (
              <span></span>
            )}
            <div className="btn-wraper">
              <button
                className="edit-btn"
                onClick={() => fileInputRef.current.click()}
                disabled={uploading || disabled}
              >
                <Pencil size={12} />
              </button>
              <button
                className="remove-btn"
                onClick={() => handleRemove(index)}
                disabled={uploading || disabled}
              >
                <Trash2 size={12} />
              </button>
              <a
                href={url}
                download={`image_${index}.jpg`}
                className="download-btn"
                target="_blank"
                rel="noopener noreferrer"
                disabled={uploading || disabled}
              >
                <Download size={12} />
              </a>
            </div>
          </div>
        ))}
      </div>
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        style={{ display: "none" }}
        onChange={handleFileSelect}
        multiple={multiple}
        disabled={disabled}
      />
      {previewUrls.length > 0 && !uploading && (
        <div className="action-buttons">
          <button
            type="button"
            className="change-btn"
            onClick={() => fileInputRef.current.click()}
            disabled={disabled}
          >
            Add
          </button>
        </div>
      )}
    </div>
  );
};