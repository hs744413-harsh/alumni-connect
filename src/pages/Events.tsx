import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import EventCard from "@/components/EventCard";
import { eventsApi } from "@/api/api";

export default function EventsPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    eventsApi.getAll().then((r) => setEvents(r.data || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout>
      <div className="max-w-6xl">
        <h1 className="text-xl font-semibold text-foreground mb-1">Events</h1>
        <p className="text-sm text-muted-foreground mb-6">Upcoming alumni events and meetups.</p>

        {loading ? (
          <div className="flex items-center justify-center py-20"><Loader2 className="w-6 h-6 animate-spin text-muted-foreground" /></div>
        ) : events.length === 0 ? (
          <p className="text-sm text-muted-foreground py-10 text-center">No events scheduled.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {events.map((e, i) => (
              <EventCard key={i} title={e.title} date={e.date} location={e.location} description={e.description} time={e.time} />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
