import { useState } from "react";
import { UserCheck, Loader2, Search } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import AlumniCard from "@/components/AlumniCard";
import { mentorApi } from "@/api/api";

export default function MentorPage() {
  const [skills, setSkills] = useState("");
  const [mentors, setMentors] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!skills.trim()) return;
    setLoading(true);
    try {
      const res = await mentorApi.find(skills.split(",").map((s) => s.trim()));
      setMentors(res.data || []);
    } catch {} finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-6xl">
        <div className="flex items-center gap-2 mb-1">
          <UserCheck className="w-5 h-5 text-accent" />
          <h1 className="text-xl font-semibold text-foreground">Mentor Finder</h1>
        </div>
        <p className="text-sm text-muted-foreground mb-6">Find mentors based on your skills and interests.</p>

        <form onSubmit={handleSearch} className="flex gap-2 mb-6 max-w-lg">
          <input
            type="text"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="Enter skills (comma-separated)"
            className="flex-1 h-10 px-3 rounded-lg border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 transition-all duration-150"
          />
          <button type="submit" disabled={loading}
            className="h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity duration-150 disabled:opacity-50 flex items-center gap-2">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            Find Mentors
          </button>
        </form>

        {mentors.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {mentors.map((m, i) => (
              <AlumniCard key={i} name={m.name} email={m.email} company={m.company} skills={m.skills} location={m.location} />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
