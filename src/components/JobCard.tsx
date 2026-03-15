import { Briefcase, MapPin, Clock } from "lucide-react";

interface JobCardProps {
  title: string;
  company?: string;
  location?: string;
  type?: string;
  description?: string;
  match_score?: number;
}

export default function JobCard({ title, company, location, type, description, match_score }: JobCardProps) {
  return (
    <div className="card-surface p-5 flex flex-col gap-3 transition-all duration-150 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Briefcase className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground text-sm">{title}</h3>
            {company && <p className="text-xs text-muted-foreground">{company}</p>}
          </div>
        </div>
        {match_score !== undefined && (
          <span className="px-2 py-0.5 rounded-full bg-accent/10 text-accent text-xs font-semibold">
            {match_score}% match
          </span>
        )}
      </div>
      {description && <p className="text-xs text-muted-foreground line-clamp-2">{description}</p>}
      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        {location && (
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3" /> {location}
          </span>
        )}
        {type && (
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" /> {type}
          </span>
        )}
      </div>
    </div>
  );
}
