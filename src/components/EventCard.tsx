import { Calendar, MapPin, Clock } from "lucide-react";

interface EventCardProps {
  title: string;
  date?: string;
  location?: string;
  description?: string;
  time?: string;
}

export default function EventCard({ title, date, location, description, time }: EventCardProps) {
  return (
    <div className="card-surface p-5 flex flex-col gap-3 transition-all duration-150 hover:shadow-md">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10">
          <Calendar className="w-4 h-4 text-primary" />
        </div>
        <h3 className="font-semibold text-foreground text-sm">{title}</h3>
      </div>
      {description && <p className="text-xs text-muted-foreground line-clamp-2">{description}</p>}
      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        {date && (
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" /> {date}
          </span>
        )}
        {time && (
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" /> {time}
          </span>
        )}
        {location && (
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3" /> {location}
          </span>
        )}
      </div>
    </div>
  );
}
