import { useState, useRef } from 'react';
import { Upload, FileText, Trash2, Eye, X, CloudUpload, File, CheckCircle2, Clock } from 'lucide-react';

export default function PdfUpload() {
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [previewFile, setPreviewFile] = useState(null);
  const fileInputRef = useRef(null);

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const addFiles = (fileList) => {
    const pdfFiles = Array.from(fileList).filter(
      (f) => f.type === 'application/pdf'
    );
    if (pdfFiles.length === 0) {
      alert('Please upload PDF files only.');
      return;
    }
    const newEntries = pdfFiles.map((f) => ({
      name: f.name,
      size: formatSize(f.size),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      file: f,
      url: URL.createObjectURL(f),
    }));
    setFiles((prev) => [...newEntries, ...prev]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleClick = () => fileInputRef.current?.click();

  const handleFileInput = (e) => {
    if (e.target.files.length) addFiles(e.target.files);
    e.target.value = '';
  };

  const removeFile = (i) => {
    setFiles((prev) => {
      const removed = prev[i];
      if (removed.url) URL.revokeObjectURL(removed.url);
      return prev.filter((_, idx) => idx !== i);
    });
  };

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">📄 PDF Upload</h1>
          <p className="text-surface-200/50">Upload your study materials and let our AI extract key concepts and generate quizzes.</p>
        </div>

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf"
          multiple
          className="hidden"
          onChange={handleFileInput}
        />

        {/* Upload Zone */}
        <div
          className={`card mb-8 border-2 border-dashed transition-all cursor-pointer ${isDragging ? 'border-primary-500 bg-primary-600/10' : 'border-primary-500/20 hover:border-primary-500/40'}`}
          onDragOver={handleDragOver}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={handleClick}
        >
          <div className="flex flex-col items-center py-10">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-all ${isDragging ? 'bg-primary-500/20 scale-110' : 'bg-surface-700/50'}`}>
              <CloudUpload className={`w-8 h-8 ${isDragging ? 'text-primary-400 animate-bounce' : 'text-primary-500/50'}`} />
            </div>
            <h3 className="text-lg font-semibold text-white mb-1">
              {isDragging ? 'Drop your PDF here!' : 'Drag & drop your PDF here'}
            </h3>
            <p className="text-sm text-surface-200/40 mb-4">or click to browse files</p>
            <div className="flex gap-2">
              <span className="badge-primary text-[10px]">PDF only</span>
              <span className="badge-primary text-[10px]">Multiple files</span>
            </div>
          </div>
        </div>

        {/* File List */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="section-title">Uploaded Files</h2>
          <span className="badge-primary">{files.length} file{files.length !== 1 ? 's' : ''}</span>
        </div>

        {files.length === 0 ? (
          <div className="card text-center py-12">
            <File className="w-12 h-12 text-surface-200/20 mx-auto mb-3" />
            <p className="text-surface-200/40">No files uploaded yet. Drag & drop or click above to add PDFs.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {files.map((file, i) => (
              <div key={i} className="card-hover flex items-center gap-4 group">
                <div className="w-10 h-10 bg-red-500/10 rounded-xl flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-red-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-white truncate">{file.name}</h3>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-xs text-surface-200/40">{file.size}</span>
                    <span className="text-xs text-surface-200/40">•</span>
                    <span className="text-xs text-surface-200/40 flex items-center gap-1">
                      <Clock className="w-3 h-3" />{file.date}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => { e.stopPropagation(); setPreviewFile(file); }}
                    className="p-2 bg-primary-600/20 text-primary-400 rounded-lg hover:bg-primary-600/30 transition-all"
                    title="Preview"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); removeFile(i); }}
                    className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-all"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              </div>
            ))}
          </div>
        )}

        {/* Preview Modal with actual PDF */}
        {previewFile && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setPreviewFile(null)}>
            <div className="card max-w-4xl w-full max-h-[85vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-red-400" />
                  <span className="font-semibold text-white">{previewFile.name}</span>
                  <span className="text-xs text-surface-200/40">{previewFile.size}</span>
                </div>
                <button onClick={() => setPreviewFile(null)} className="p-1 text-surface-200/40 hover:text-white transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 bg-surface-800/50 rounded-xl border border-primary-500/10 overflow-hidden" style={{ minHeight: '500px' }}>
                {previewFile.url ? (
                  <iframe
                    src={previewFile.url}
                    className="w-full h-full min-h-[500px]"
                    title={previewFile.name}
                  />
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <p className="text-surface-200/40">Preview not available</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
