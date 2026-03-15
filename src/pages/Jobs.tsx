import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import JobCard from "@/components/JobCard";
import { jobsApi } from "@/api/api";

export default function JobsPage() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    jobsApi.getAll().then((r) => setJobs(r.data || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout>
      <div className="max-w-6xl">
        <h1 className="text-xl font-semibold text-foreground mb-1">Job Board</h1>
        <p className="text-sm text-muted-foreground mb-6">Explore available positions from the alumni network.</p>

        {loading ? (
          <div className="flex items-center justify-center py-20"><Loader2 className="w-6 h-6 animate-spin text-muted-foreground" /></div>
        ) : jobs.length === 0 ? (
          <p className="text-sm text-muted-foreground py-10 text-center">No jobs available.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {jobs.map((j, i) => (
              <JobCard key={i} title={j.title} company={j.company} location={j.location} type={j.type} description={j.description} />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
