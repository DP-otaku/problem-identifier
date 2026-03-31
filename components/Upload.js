"use client";

import { useState } from "react";
import { detectIssue } from "../utils/api";

export default function Upload() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);

  // Handle file
  const handleFile = async (file) => {
    if (!file) return;

    setImage(URL.createObjectURL(file));
    setLoading(true);

    const res = await detectIssue(file);
    setResult(res);

    setLoading(false);
  };

  // Input upload
  const handleUpload = (e) => {
    const file = e.target.files[0];
    handleFile(file);
  };

  // Drag events
  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);

    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full">

      {/* Drag & Drop Box */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`w-full border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition 
        ${dragging 
          ? "border-blue-500 bg-blue-50 dark:bg-gray-700" 
          : "border-gray-300 dark:border-gray-600"}`}
      >
        <p className="text-gray-500 dark:text-gray-300 text-sm">
          {dragging ? "Drop image here 👇" : "Drag & drop or click to upload"}
        </p>

        {/* Hidden input */}
        <input
          type="file"
          onChange={handleUpload}
          className="hidden"
          id="fileUpload"
        />

        <label htmlFor="fileUpload" className="block mt-2 text-blue-500 underline">
          Browse files
        </label>
      </div>

      {/* Image Preview */}
      {image && (
        <img
          src={image}
          alt="preview"
          className="rounded-xl shadow-md w-full max-h-64 object-cover"
        />
      )}

      {/* Loading */}
      {loading && (
        <div className="flex items-center gap-2 text-blue-500 font-medium">
          <span className="animate-spin h-5 w-5 border-2 border-blue-500 border-t-transparent rounded-full"></span>
          Analyzing...
        </div>
      )}

      {/* Result */}
      {result && !loading && (
        <div className="w-full grid gap-3">

          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
            <h3 className="font-semibold">🚨 Issue</h3>
            <p>{result}</p>
          </div>

          <div className="bg-blue-100 dark:bg-blue-900 p-4 rounded-xl">
            <h3 className="font-semibold">📂 Category</h3>
            <p>Auto-detected</p>
          </div>

          <div className="bg-red-100 dark:bg-red-900 p-4 rounded-xl">
            <h3 className="font-semibold">⚠️ Severity</h3>
            <p>Based on confidence</p>
          </div>

        </div>
      )}
    </div>
  );
}