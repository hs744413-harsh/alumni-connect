import { useState } from "react";
import { Upload, FileText, Loader2, CheckCircle } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { resumeApi } from "@/api/api";

export default function ResumePage() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    try {
      await resumeApi.upload(file);
      setUploaded(true);
    } catch {} finally {
      setUploading(false);
    }
  };

  const handleAnalyze = async () => {
    setAnalyzing(true);
    try {
      const res = await resumeApi.analyze();
      setAnalysis(res.data);
    } catch {} finally {
      setAnalyzing(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl">
        <h1 className="text-xl font-semibold text-foreground mb-1">Resume AI</h1>
        <p className="text-sm text-muted-foreground mb-6">Upload your resume and get AI-powered analysis.</p>

        <div className="card-surface p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">Upload Resume</label>
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
              <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="block mx-auto text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:opacity-90"
              />
              {file && <p className="text-sm text-foreground mt-2">{file.name}</p>}
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={handleUpload} disabled={!file || uploading}
              className="h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity duration-150 disabled:opacity-50 flex items-center gap-2">
              {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              Upload
            </button>
            <button onClick={handleAnalyze} disabled={!uploaded || analyzing}
              className="h-10 px-4 rounded-lg bg-accent text-accent-foreground text-sm font-medium hover:opacity-90 transition-opacity duration-150 disabled:opacity-50 flex items-center gap-2">
              {analyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />}
              Analyze
            </button>
          </div>

          {uploaded && (
            <div className="flex items-center gap-2 text-sm text-primary">
              <CheckCircle className="w-4 h-4" /> Resume uploaded successfully
            </div>
          )}

          {analysis && (
            <div className="card-surface p-4 bg-muted/30">
              <h3 className="text-sm font-semibold text-foreground mb-2">Analysis Results</h3>
              <pre className="text-xs text-muted-foreground whitespace-pre-wrap">{JSON.stringify(analysis, null, 2)}</pre>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
