import { User, Building2, MapPin } from "lucide-react";

interface AlumniCardProps {
  name: string;
  email?: string;
  company?: string;
  skills?: string[];
  location?: string;
}

export default function AlumniCard({ name, email, company, skills, location }: AlumniCardProps) {
  return (
    <div className="card-surface p-5 flex flex-col gap-3 transition-all duration-150 hover:shadow-md">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
          {name?.[0]?.toUpperCase() || "A"}
        </div>
        <div className="min-w-0">
          <h3 className="font-semibold text-foreground text-sm truncate">{name}</h3>
          {email && <p className="text-xs text-muted-foreground truncate">{email}</p>}
        </div>
      </div>
      {company && (
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Building2 className="w-3.5 h-3.5" />
          <span>{company}</span>
        </div>
      )}
      {location && (
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="w-3.5 h-3.5" />
          <span>{location}</span>
        </div>
      )}
      {skills && skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {skills.slice(0, 4).map((s) => (
            <span key={s} className="px-2 py-0.5 rounded-md bg-muted text-xs font-medium text-muted-foreground">
              {s}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
