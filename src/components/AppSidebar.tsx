import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard, Users, Briefcase, Calendar, FileText,
  UserCheck, MessageSquare, User, ChevronLeft, ChevronRight, Sparkles
} from "lucide-react";
import { useState } from "react";

const navGroups = [
  {
    label: "General",
    items: [
      { title: "Dashboard", path: "/", icon: LayoutDashboard },
      { title: "Alumni", path: "/alumni", icon: Users },
      { title: "Jobs", path: "/jobs", icon: Briefcase },
      { title: "Events", path: "/events", icon: Calendar },
    ],
  },
  {
    label: "AI Tools",
    items: [
      { title: "Resume AI", path: "/resume", icon: FileText },
      { title: "Job Match", path: "/job-match", icon: Sparkles },
      { title: "Mentor Finder", path: "/mentor", icon: UserCheck },
      { title: "AI Chat", path: "/chatbot", icon: MessageSquare },
    ],
  },
  {
    label: "Account",
    items: [
      { title: "Profile", path: "/profile", icon: User },
    ],
  },
];

export default function AppSidebar() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`sticky top-0 h-screen bg-card border-r border-border flex flex-col transition-all duration-200 ${
        collapsed ? "w-16" : "w-[260px]"
      }`}
    >
      <div className="h-14 flex items-center px-4 border-b border-border">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Users className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">AlumniAI</span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="ml-auto p-1.5 rounded-md hover:bg-muted text-muted-foreground transition-colors duration-150"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-6">
            {!collapsed && (
              <p className="px-4 mb-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                {group.label}
              </p>
            )}
            <ul className="space-y-0.5 px-2">
              {group.items.map((item) => {
                const active = location.pathname === item.path;
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                        active
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      } ${collapsed ? "justify-center" : ""}`}
                      title={collapsed ? item.title : undefined}
                    >
                      <item.icon className="w-[18px] h-[18px] flex-shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
