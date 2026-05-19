import React from "react";
import { Tag, Clock } from "lucide-react";

const CATEGORY_COLORS = {
  strength: "bg-red-500/10 text-red-400 border-red-500/20",
  cardio: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  nutrition: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  general: "bg-blue-500/10 text-blue-400 border-blue-500/20",
};

export default function FeedCard({ feed, isNew }) {
  const { title, content, category, coachName, createdAt } = feed;
  const lowerCategory = (category || "general").toLowerCase();
  const badgeClass = CATEGORY_COLORS[lowerCategory] || CATEGORY_COLORS.general;

  // Simple relative time helper
  const formatTimeAgo = (dateString) => {
    try {
      const diffMs = Date.now() - new Date(dateString).getTime();
      const diffSecs = Math.floor(diffMs / 1000);
      const diffMins = Math.floor(diffSecs / 60);
      const diffHours = Math.floor(diffMins / 60);
      const diffDays = Math.floor(diffHours / 24);

      if (diffSecs < 10) return "just now";
      if (diffSecs < 60) return `${diffSecs}s ago`;
      if (diffMins < 60) return `${diffMins}m ago`;
      if (diffHours < 24) return `${diffHours}h ago`;
      return `${diffDays}d ago`;
    } catch (_) {
      return "some time ago";
    }
  };

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/30 hover:shadow-[0_8px_30px_rgba(255,102,0,0.08)] ${
        isNew ? "animate-[slideIn_0.5s_ease-out_forwards]" : ""
      }`}
    >
      {isNew && (
        <span className="absolute top-0 right-0 rounded-bl-xl bg-orange-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
          New Event
        </span>
      )}

      {/* Header Info */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <span
          className={`flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider ${badgeClass}`}
        >
          <Tag className="h-3 w-3" />
          {category}
        </span>
        <span className="flex items-center gap-1.5 text-xs text-slate-400" suppressHydrationWarning>
          <Clock className="h-3 w-3" />
          {formatTimeAgo(createdAt)}
        </span>
      </div>

      {/* Main Content */}
      <h3 className="mb-3 text-lg font-bold tracking-tight text-white hover:text-orange-400 transition-colors">
        {title}
      </h3>
      <p className="mb-6 leading-relaxed text-slate-300 text-sm whitespace-pre-line">
        {content}
      </p>

      {/* Footer Coach */}
      <div className="flex items-center gap-3 border-t border-white/5 pt-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-600 text-white shadow-inner font-bold text-sm">
          {coachName ? coachName.charAt(0).toUpperCase() : "C"}
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-200">{coachName || "Coach"}</p>
          <p className="text-[10px] uppercase tracking-wider text-orange-400/80 font-bold">
            Certified Coach
          </p>
        </div>
      </div>
    </div>
  );
}
