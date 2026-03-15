import { useEffect, useState } from "react";
import { Search, Loader2 } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import AlumniCard from "@/components/AlumniCard";
import { alumniApi } from "@/api/api";

export default function AlumniPage() {
  const [alumni, setAlumni] = useState<any[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    alumniApi.getAll().then((r) => setAlumni(r.data || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setSearching(true);
    try {
      const res = await alumniApi.search(query);
      setAlumni(res.data || []);
    } catch {} finally {
      setSearching(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-6xl">
        <h1 className="text-xl font-semibold text-foreground mb-1">Alumni Network</h1>
        <p className="text-sm text-muted-foreground mb-6">Browse and search alumni using AI.</p>

        <form onSubmit={handleSearch} className="flex gap-2 mb-6 max-w-lg">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by skills, company..."
              className="w-full h-10 pl-9 pr-4 rounded-lg border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 transition-all duration-150"
            />
          </div>
          <button type="submit" disabled={searching}
            className="h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity duration-150 disabled:opacity-50 flex items-center gap-2">
            {searching && <Loader2 className="w-4 h-4 animate-spin" />}
            AI Search
          </button>
        </form>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
          </div>
        ) : alumni.length === 0 ? (
          <p className="text-sm text-muted-foreground py-10 text-center">No alumni found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {alumni.map((a, i) => (
              <AlumniCard key={i} name={a.name} email={a.email} company={a.company} skills={a.skills} location={a.location} />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
