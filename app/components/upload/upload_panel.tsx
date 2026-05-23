"use client";

import { useState } from "react";
import RunButton from "@/app/components/ui/buttons";

export default function UploadPanel({ onRun }: { onRun: (data: any) => void }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);

  const handleRun = () => {
    setError("");

    try {
      const parsed = JSON.parse(text);
      onRun(parsed);
    } catch (e) {
      setError("Invalid JSON. Please check your input.");
    }
  };

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

    setFileName(file.name);

    const content = await file.text();

    try {
      const parsed = JSON.parse(content);
      setText(JSON.stringify(parsed, null, 2));
      setError("");
    } catch {
      setError("File must be valid JSON for now.");
    }
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
      <h2 className="text-xl font-semibold">Input Dataset</h2>

      {/* File upload */}
      <div className="flex items-center justify-between gap-4 p-4 rounded-xl border border-zinc-800 bg-zinc-950">
  <input
    id="file-upload"
    type="file"
    accept=".json"
    onChange={handleFile}
    className="hidden"
  />

  {/* LEFT: file label */}
  <label
    htmlFor="file-upload"
    className="
      cursor-pointer
      px-4 py-2
      rounded-xl
      bg-cyan-500/10
      border border-cyan-500/30
      text-cyan-400
      font-medium
      hover:bg-cyan-500/20
      transition
    "
    >
      Choose File
    </label>

      {/* RIGHT: file status (optional enhancement) */}
      <span className="text-sm text-zinc-400 truncate max-w-[60%]">
        {fileName ?? "No file selected"}
      </span>
    </div>

      {/* JSON input */}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste JSON dataset here..."
        className="w-full h-64 bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm font-mono"
      />

      {error && <p className="text-red-400 text-sm">{error}</p>}

      <RunButton onClick={handleRun}>
        Run Pipeline
      </RunButton>
    </div>
  );
}