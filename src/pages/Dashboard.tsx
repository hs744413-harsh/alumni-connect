import { useEffect, useState } from "react";
import { Users, Briefcase, Calendar, Sparkles } from "lucide-react";
import StatCard from "@/components/StatCard";
import DashboardLayout from "@/components/DashboardLayout";
import { alumniApi, jobsApi, eventsApi } from "@/api/api";

export default function DashboardPage() {
  const [stats, setStats] = useState({ alumni: 0, jobs: 0, events: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [alumniRes, jobsRes, eventsRes] = await Promise.allSettled([
          alumniApi.getAll(),
          jobsApi.getAll(),
          eventsApi.getAll(),
        ]);
        setStats({
          alumni: alumniRes.status === "fulfilled" ? alumniRes.value.data?.length || 0 : 0,
          jobs: jobsRes.status === "fulfilled" ? jobsRes.value.data?.length || 0 : 0,
          events: eventsRes.status === "fulfilled" ? eventsRes.value.data?.length || 0 : 0,
        });
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <DashboardLayout>
      <div className="max-w-6xl">
        <h1 className="text-xl font-semibold text-foreground mb-1">Dashboard</h1>
        <p className="text-sm text-muted-foreground mb-6">Welcome to your alumni network overview.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Alumni"
            value={loading ? "..." : stats.alumni}
            icon={<Users className="w-5 h-5" />}
            subtitle="Connected members"
          />
          <StatCard
            title="Active Jobs"
            value={loading ? "..." : stats.jobs}
            icon={<Briefcase className="w-5 h-5" />}
            subtitle="Open positions"
          />
          <StatCard
            title="Upcoming Events"
            value={loading ? "..." : stats.events}
            icon={<Calendar className="w-5 h-5" />}
            subtitle="This month"
          />
          <StatCard
            title="AI Career Tips"
            value="Ready"
            icon={<Sparkles className="w-5 h-5" />}
            subtitle="Personalized insights"
          />
        </div>
      </div>
    </DashboardLayout>
  );
}
