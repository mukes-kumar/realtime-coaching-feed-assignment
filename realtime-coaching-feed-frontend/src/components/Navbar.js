"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { socket } from "@/services/socket";
import { Activity, Plus, Bell, Check, Trash2, Tag, Clock } from "lucide-react";

export default function Navbar() {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (!socket) return;

    // Listen to real-time new feeds for notifications
    const handleNewFeed = (feed) => {
      // Prevent duplicate notifications
      setNotifications((prev) => {
        const exists = prev.some((n) => n.id === feed._id);
        if (exists) return prev;

        const newNotification = {
          id: feed._id,
          title: feed.title,
          coachName: feed.coachName,
          category: feed.category,
          createdAt: new Date(),
        };

        setUnreadCount((count) => count + 1);
        return [newNotification, ...prev];
      });
    };

    socket.on("new_feed", handleNewFeed);

    return () => {
      socket.off("new_feed", handleNewFeed);
    };
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const markAllAsRead = () => {
    setUnreadCount(0);
  };

  const clearAll = () => {
    setNotifications([]);
    setUnreadCount(0);
    setIsOpen(false);
  };

  const formatRelativeTime = (date) => {
    const diff = Date.now() - new Date(date).getTime();
    const secs = Math.floor(diff / 1000);
    const mins = Math.floor(secs / 60);
    if (secs < 10) return "just now";
    if (secs < 60) return `${secs}s ago`;
    return `${mins}m ago`;
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-white/5 bg-slate-950/80 backdrop-blur-md px-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-600 text-white shadow-md shadow-orange-600/10 group-hover:scale-105 transition-transform duration-200">
            <Activity className="h-4.5 w-4.5 animate-pulse" />
          </span>
          <span className="font-bold tracking-tight text-white group-hover:text-orange-400 transition-colors">
            Coaching<span className="text-orange-500 font-extrabold">Feed</span>
          </span>
        </Link>

        {/* Links & Notifications */}
        <div className="flex items-center gap-4 sm:gap-6">
          <Link
            href="/"
            className="text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-white transition-colors"
          >
            Wall Feed
          </Link>
          <Link
            href="/admin"
            className="hidden sm:flex items-center gap-1.5 rounded-xl bg-orange-600/10 border border-orange-500/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-orange-400 hover:bg-orange-600 hover:text-white hover:border-orange-600 transition-all duration-200"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Feed
          </Link>

          {/* Real-time Notification Bell container */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => {
                setIsOpen(!isOpen);
                if (!isOpen) {
                  // Mark as read when opening dropdown
                  setUnreadCount(0);
                }
              }}
              className="relative p-2 rounded-xl border border-white/5 bg-slate-900/60 hover:bg-slate-800/80 text-slate-300 hover:text-white transition-all focus:outline-none"
              title="Notifications"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[8px] font-bold text-white shadow-lg animate-bounce">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Dropdown Notification Box */}
            {isOpen && (
              <div className="absolute right-0 mt-3 w-80 sm:w-96 origin-top-right rounded-2xl border border-white/10 bg-slate-900/95 p-4 shadow-2xl backdrop-blur-xl animate-fadeIn z-50">
                <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-3">
                  <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                    <Bell className="h-4 w-4 text-orange-500" />
                    Live Coaching Feed Updates
                  </h4>
                  {notifications.length > 0 && (
                    <div className="flex gap-2">
                      <button
                        onClick={markAllAsRead}
                        className="text-[10px] font-semibold text-slate-400 hover:text-white flex items-center gap-0.5"
                        title="Mark as read"
                      >
                        <Check className="h-3 w-3" /> Mark read
                      </button>
                      <button
                        onClick={clearAll}
                        className="text-[10px] font-semibold text-red-400 hover:text-red-300 flex items-center gap-0.5"
                        title="Clear all"
                      >
                        <Trash2 className="h-3 w-3" /> Clear
                      </button>
                    </div>
                  )}
                </div>

                {/* Notifications list */}
                <div className="max-h-60 overflow-y-auto space-y-2.5 pr-1">
                  {notifications.length > 0 ? (
                    notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className="rounded-xl border border-white/5 bg-slate-950/40 p-3 hover:bg-slate-950/90 hover:border-orange-500/20 transition-all duration-200"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-orange-400">
                            {notification.coachName}
                          </span>
                          <span className="flex items-center gap-1 text-[9px] text-slate-500">
                            <Clock className="h-2.5 w-2.5" />
                            {formatRelativeTime(notification.createdAt)}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-white line-clamp-1">
                          {notification.title}
                        </p>
                        <span className="mt-1.5 inline-flex items-center gap-1 rounded bg-slate-900 border border-white/5 px-1.5 py-0.5 text-[8px] font-medium text-slate-400">
                          <Tag className="h-2 w-2" />
                          {notification.category}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="py-8 text-center text-slate-500 text-xs flex flex-col items-center justify-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-slate-950 border border-white/5 flex items-center justify-center text-slate-600">
                        <Bell className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-400">No new alerts</p>
                        <p className="text-[10px] text-slate-600">Waiting for live coach announcements...</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
