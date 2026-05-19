"use client";

import React, { useState } from "react";
import api from "@/services/api";
import toast from "react-hot-toast";
import { PlusCircle, Loader2, ArrowLeft, ShieldAlert } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Admin() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "General",
    coachName: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  // Local Form Validation
  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = "Title is required.";
    } else if (formData.title.length < 3 || formData.title.length > 100) {
      newErrors.title = "Title must be between 3 and 100 characters.";
    }

    if (!formData.content.trim()) {
      newErrors.content = "Content is required.";
    } else if (formData.content.length < 10) {
      newErrors.content = "Content must be at least 10 characters long.";
    }

    if (!formData.coachName.trim()) {
      newErrors.coachName = "Coach Name is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please resolve form validation errors.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await api.post("/feed", formData);
      toast.success("Feed published and broadcasted live!");
      // Reset form
      setFormData({
        title: "",
        content: "",
        category: "General",
        coachName: formData.coachName, // Retain coach name for convenience
      });
      // Navigate back to home to see it live
      setTimeout(() => {
        router.push("/");
      }, 1000);
    } catch (err) {
      console.error("Error creating feed:", err);
      const serverMessage = err.response?.data?.message || "Failed to create feed.";
      toast.error(serverMessage);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        {/* Navigation Back Button */}
        <button
          onClick={() => router.push("/")}
          className="mb-8 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Wall
        </button>

        {/* Panel Container */}
        <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-8 backdrop-blur-md shadow-2xl">
          <div className="mb-8 border-b border-white/10 pb-6">
            <h2 className="flex items-center gap-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              <PlusCircle className="h-7 w-7 text-orange-500" />
              Publish Coaching Feed
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Create a new post. It will instantly publish to the DB and broadcast to all live clients!
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Coach Name Input */}
            <div>
              <label htmlFor="coachName" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                Coach Name
              </label>
              <input
                type="text"
                id="coachName"
                name="coachName"
                placeholder="e.g. Coach Sarah Jenkins"
                value={formData.coachName}
                onChange={handleChange}
                disabled={submitting}
                className={`w-full rounded-xl border bg-slate-950/60 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none backdrop-blur-sm transition-all focus:ring-1 ${
                  errors.coachName
                    ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/30"
                    : "border-white/10 focus:border-orange-500/50 focus:ring-orange-500/30"
                }`}
              />
              {errors.coachName && (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400 font-medium">
                  <ShieldAlert className="h-3 w-3" />
                  {errors.coachName}
                </p>
              )}
            </div>

            {/* Grid Layout for Title & Category */}
            <div className="grid gap-6 sm:grid-cols-3">
              {/* Title Input */}
              <div className="sm:col-span-2">
                <label htmlFor="title" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Feed Title
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  placeholder="e.g. Advanced Plank Progressions"
                  value={formData.title}
                  onChange={handleChange}
                  disabled={submitting}
                  className={`w-full rounded-xl border bg-slate-950/60 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none backdrop-blur-sm transition-all focus:ring-1 ${
                    errors.title
                      ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/30"
                      : "border-white/10 focus:border-orange-500/50 focus:ring-orange-500/30"
                  }`}
                />
                {errors.title && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400 font-medium">
                    <ShieldAlert className="h-3 w-3" />
                    {errors.title}
                  </p>
                )}
              </div>

              {/* Category Dropdown */}
              <div>
                <label htmlFor="category" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Category
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  disabled={submitting}
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/30"
                >
                  <option value="General">General</option>
                  <option value="Strength">Strength</option>
                  <option value="Cardio">Cardio</option>
                  <option value="Nutrition">Nutrition</option>
                </select>
              </div>
            </div>

            {/* Content Input */}
            <div>
              <label htmlFor="content" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                Feed Content (Markdown/Text)
              </label>
              <textarea
                id="content"
                name="content"
                rows={6}
                placeholder="Share workout blueprints, daily targets, or macro tips here..."
                value={formData.content}
                onChange={handleChange}
                disabled={submitting}
                className={`w-full rounded-xl border bg-slate-950/60 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none backdrop-blur-sm transition-all focus:ring-1 ${
                  errors.content
                    ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/30"
                    : "border-white/10 focus:border-orange-500/50 focus:ring-orange-500/30"
                }`}
              />
              {errors.content && (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400 font-medium">
                  <ShieldAlert className="h-3 w-3" />
                  {errors.content}
                </p>
              )}
            </div>

            {/* Form Submit Button */}
            <div className="border-t border-white/5 pt-6">
              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-orange-600/20 transition-all hover:bg-orange-500 hover:shadow-orange-500/30 disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Broadcasting Feed...
                  </>
                ) : (
                  <>
                    Publish Feed Event
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
