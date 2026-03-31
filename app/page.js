"use client";

import { useState } from "react";
import Upload from "../components/Upload";

export default function Home() {
  const [dark, setDark] = useState(false);

  return (
    <main className={dark ? "dark" : ""}>
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 p-6">

        {/* Toggle Button */}
        <button
          onClick={() => setDark(!dark)}
          className="absolute top-4 right-4 px-3 py-1 bg-black text-white rounded-lg dark:bg-white dark:text-black"
        >
          {dark ? "☀️ Light" : "🌙 Dark"}
        </button>

        {/* Card */}
        <div className="bg-white dark:bg-gray-800 shadow-2xl rounded-3xl p-8 w-full max-w-xl text-center">

          <h1 className="text-3xl font-bold mb-2">
            🚧 Civic Issue Detector
          </h1>

          <p className="text-gray-500 dark:text-gray-300 mb-6">
            Upload an image to detect civic issues using AI
          </p>

          <Upload />

        </div>
      </div>
    </main>
  );
}