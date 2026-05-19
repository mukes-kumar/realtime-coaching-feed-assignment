"use client";

import React, { useEffect, useState } from "react";
import api from "@/services/api";
import { socket, subscribeToFeeds, unsubscribeFromFeeds } from "@/services/socket";
import FeedCard from "@/components/FeedCard";
import toast from "react-hot-toast";
import { RefreshCw, Radio, Search, Activity, AlertCircle } from "lucide-react";

export default function Home() {
  const [feeds, setFeeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [socketStatus, setSocketStatus] = useState("disconnected");
  const [liveAddedIds, setLiveAddedIds] = useState(new Set());
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  // Fetch initial feeds
  const fetchFeeds = async (showLoading = true) => {
    if (showLoading) setLoading(true);
    setError(null);
    try {
      const response = await api.get("/feeds");
      setFeeds(response.data?.data || []);
    } catch (err) {
      console.error("Error fetching feeds:", err);
      setError(
        err.response?.data?.message || "Failed to fetch coaching feeds. Please try again."
      );
      toast.error("Failed to load feeds wall.");
    } finally {
      if (showLoading) setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeeds();

    if (!socket) return;

    // Set initial connection status
    setSocketStatus(socket.connected ? "connected" : "disconnected");

    // Socket Event listeners
    const handleConnect = () => {
      setSocketStatus("connected");
      toast.success("Live coaching feed connected!", { id: "socket-toast" });
    };

    const handleDisconnect = () => {
      setSocketStatus("disconnected");
    };

    const handleReconnectAttempt = () => {
      setSocketStatus("reconnecting");
    };

    const handleConnectError = () => {
      setSocketStatus("disconnected");
    };

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("reconnect_attempt", handleReconnectAttempt);
    socket.on("connect_error", handleConnectError);

    // Subscribe to feed events
    subscribeToFeeds((newFeed) => {
      setFeeds((prevFeeds) => {
        // Prevent duplicate events
        const alreadyExists = prevFeeds.some((f) => f._id === newFeed._id);
        if (alreadyExists) return prevFeeds;

        // Visual "New Event" banner indicator
        setLiveAddedIds((prevSet) => {
          const next = new Set(prevSet);
          next.add(newFeed._id);
          return next;
        });

        toast.success(`New coaching post: "${newFeed.title}"`, {
          icon: "🔥",
          duration: 4000,
        });

        return [newFeed, ...prevFeeds];
      });
    });

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("reconnect_attempt", handleReconnectAttempt);
      socket.off("connect_error", handleConnectError);
      unsubscribeFromFeeds();
    };
  }, []);

  // Filter feeds based on category & search query
  const filteredFeeds = feeds.filter((feed) => {
    const matchesCategory =
      categoryFilter === "All" ||
      feed.category?.toLowerCase() === categoryFilter.toLowerCase();
    const matchesSearch =
      feed.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      feed.content?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      feed.coachName?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Top Header */}
        <header className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-center border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-600 shadow-lg text-white">
                <Activity className="h-5 w-5 animate-pulse" />
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                Coaching Feed Wall
              </h1>
            </div>
            <p className="mt-2 text-sm text-slate-400">
              Get real-time insights, workouts, and tips directly from certified coaches.
            </p>
          </div>

          {/* Connection Status Badge */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => fetchFeeds(true)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
              title="Refresh Feeds"
            >
              <RefreshCw className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2 rounded-2xl border border-white/5 bg-slate-900/80 px-4 py-2 shadow-inner">
              <Radio
                className={`h-4 w-4 ${socketStatus === "connected"
                  ? "text-emerald-500 animate-pulse"
                  : socketStatus === "reconnecting"
                    ? "text-amber-500 animate-spin"
                    : "text-red-500"
                  }`}
              />
              <span className="text-xs font-semibold capitalize tracking-wide">
                {socketStatus === "connected" && (
                  <span className="text-emerald-400 font-bold">Live Synced</span>
                )}
                {socketStatus === "reconnecting" && (
                  <span className="text-amber-400 font-bold">Reconnecting...</span>
                )}
                {socketStatus === "disconnected" && (
                  <span className="text-red-400 font-bold">Offline</span>
                )}
              </span>
            </div>
          </div>
        </header>

        {/* Filters and Search Bar */}
        <section className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Categories Tab Selector */}
          <div className="flex flex-wrap gap-2">
            {["All", "Strength", "Cardio", "Nutrition", "General"].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wider border transition-all duration-200 ${categoryFilter === cat
                  ? "bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-500/20"
                  : "bg-slate-900/60 border-white/10 text-slate-400 hover:text-slate-200 hover:border-white/20"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:max-w-xs">
            <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search posts or coaches..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-900/60 py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-500 outline-none backdrop-blur-sm transition-all focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50"
            />
          </div>
        </section>

        {/* Error State */}
        {error && (
          <div className="mb-8 rounded-2xl border border-red-500/20 bg-red-500/5 p-4 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-bold text-red-400">Connection Error</h4>
              <p className="text-sm text-slate-300 mt-1">{error}</p>
              <button
                onClick={() => fetchFeeds(true)}
                className="mt-3 text-xs font-bold text-red-400 hover:text-red-300 underline"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {/* Loading Spinner */}
        {loading ? (
          <div className="flex min-h-[400px] flex-col items-center justify-center gap-4">
            <RefreshCw className="h-10 w-10 text-orange-500 animate-spin" />
            <p className="text-sm text-slate-400 font-medium">Fetching fresh updates...</p>
          </div>
        ) : filteredFeeds.length > 0 ? (
          /* Cards Grid */
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 animate-fadeIn">
            {filteredFeeds.map((feed) => (
              <FeedCard
                key={feed._id}
                feed={feed}
                isNew={liveAddedIds.has(feed._id)}
              />
            ))}
          </div>
        ) : (
          /* Empty state */
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-slate-900/20 p-8 text-center backdrop-blur-sm">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-900 border border-white/5 text-slate-400">
              <Activity className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-white">No feeds found</h3>
            <p className="mt-1 text-sm text-slate-400 max-w-sm">
              We couldn't find any coaching updates matching your criteria. Wait for coaches to post or create a new post!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
