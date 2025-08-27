import React, { useState } from 'react';

export default function FileSummarizer() {
  const [file, setFile] = useState<File | null>(null);
  const [summary, setSummary] = useState<string[]>([]);
  const [filename, setFilename] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    // Upload file
    const uploadRes = await fetch('http://127.0.0.1:8000/upload', {
      method: 'POST',
      body: formData,
    });
    const uploadData = await uploadRes.json();
    setFilename(uploadData.filename);

    // Summarize
    const summarizeRes = await fetch('http://127.0.0.1:8000/summarize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ file_name: uploadData.filename }),
    });
    const summarizeData = await summarizeRes.json();
    setSummary(summarizeData.summary);
    setLoading(false);
  };

  return (
    <div className="bg-black text-white p-6 rounded-lg max-w-md mx-auto mt-10 border border-white shadow-lg">
      <h2 className="text-2xl mb-4 font-bold text-center">Legal Document Summarizer</h2>
      <input type="file" onChange={handleFileChange} className="mb-4 w-full text-white" />
      <button
        onClick={handleUpload}
        disabled={!file || loading}
        className="bg-white text-black px-4 py-2 rounded w-full font-semibold hover:bg-gray-200 disabled:opacity-50"
      >
        {loading ? 'Processing...' : 'Upload & Summarize'}
      </button>
      {Array.isArray(summary) && summary.length > 0 && (
        <div className="mt-6 bg-white text-black p-4 rounded">
          <h3 className="text-lg mb-2 font-semibold">Summary:</h3>
          <ul className="list-disc pl-5">
            {summary.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
