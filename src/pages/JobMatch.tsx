import { useEffect, useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import JobCard from "@/components/JobCard";
import { resumeApi } from "@/api/api";

export default function JobMatchPage() {
  const [matches, setMatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    resumeApi.jobMatch().then((r) => setMatches(r.data || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout>
      <div className="max-w-6xl">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="w-5 h-5 text-accent" />
          <h1 className="text-xl font-semibold text-foreground">AI Job Matches</h1>
        </div>
        <p className="text-sm text-muted-foreground mb-6">Personalized job recommendations based on your resume.</p>

        {loading ? (
          <div className="flex items-center justify-center py-20"><Loader2 className="w-6 h-6 animate-spin text-muted-foreground" /></div>
        ) : matches.length === 0 ? (
          <p className="text-sm text-muted-foreground py-10 text-center">Upload your resume first to get AI matches.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {matches.map((j, i) => (
              <JobCard key={i} title={j.title} company={j.company} location={j.location} description={j.description} match_score={j.match_score} />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
