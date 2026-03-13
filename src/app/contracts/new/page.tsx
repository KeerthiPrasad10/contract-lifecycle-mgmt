"use client";

import { useState } from "react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { ArrowLeft, Save, Send } from "lucide-react";
import Link from "next/link";
import { TYPE_LABELS } from "@/lib/contract-utils";
import type { ContractType, Priority } from "@/types/contract";

export default function NewContractPage() {
  const [form, setForm] = useState({
    title: "",
    type: "service_agreement" as ContractType,
    counterparty: "",
    value: "",
    startDate: "",
    endDate: "",
    department: "",
    priority: "medium" as Priority,
    description: "",
    tags: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const inputClasses =
    "w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all";

  const labelClasses = "block text-sm font-medium text-white/60 mb-2";

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-300">
      {/* Back nav */}
      <Link
        href="/contracts"
        className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white/70 transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Contracts
      </Link>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-white mb-2">
          Create New Contract
        </h1>
        <p className="text-white/50">
          Fill in the details below to create a new contract.
        </p>
      </div>

      {/* Form */}
      <div className="space-y-6">
        {/* Basic Information */}
        <GlassPanel title="Basic Information">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="sm:col-span-2">
              <label className={labelClasses}>Contract Title</label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g., Cloud Services Master Agreement"
                className={inputClasses}
              />
            </div>
            <div>
              <label className={labelClasses}>Contract Type</label>
              <select
                name="type"
                value={form.type}
                onChange={handleChange}
                className={inputClasses}
              >
                {Object.entries(TYPE_LABELS).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClasses}>Priority</label>
              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
                className={inputClasses}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>
            <div>
              <label className={labelClasses}>Counterparty</label>
              <input
                name="counterparty"
                value={form.counterparty}
                onChange={handleChange}
                placeholder="Company or individual name"
                className={inputClasses}
              />
            </div>
            <div>
              <label className={labelClasses}>Department</label>
              <input
                name="department"
                value={form.department}
                onChange={handleChange}
                placeholder="e.g., Engineering, Legal, Marketing"
                className={inputClasses}
              />
            </div>
          </div>
        </GlassPanel>

        {/* Financial & Dates */}
        <GlassPanel title="Financial & Dates">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className={labelClasses}>Contract Value (USD)</label>
              <input
                name="value"
                type="number"
                value={form.value}
                onChange={handleChange}
                placeholder="0"
                className={inputClasses}
              />
            </div>
            <div>
              <label className={labelClasses}>Start Date</label>
              <input
                name="startDate"
                type="date"
                value={form.startDate}
                onChange={handleChange}
                className={inputClasses}
              />
            </div>
            <div>
              <label className={labelClasses}>End Date</label>
              <input
                name="endDate"
                type="date"
                value={form.endDate}
                onChange={handleChange}
                className={inputClasses}
              />
            </div>
          </div>
        </GlassPanel>

        {/* Details */}
        <GlassPanel title="Details">
          <div className="space-y-6">
            <div>
              <label className={labelClasses}>Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                placeholder="Describe the scope and purpose of this contract..."
                className={inputClasses + " resize-none"}
              />
            </div>
            <div>
              <label className={labelClasses}>
                Tags{" "}
                <span className="text-white/30 font-normal">
                  (comma-separated)
                </span>
              </label>
              <input
                name="tags"
                value={form.tags}
                onChange={handleChange}
                placeholder="e.g., cloud, infrastructure, critical"
                className={inputClasses}
              />
            </div>
          </div>
        </GlassPanel>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <Link
            href="/contracts"
            className="px-6 py-3 rounded-xl text-sm text-white/50 hover:text-white/70 transition-colors"
          >
            Cancel
          </Link>
          <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white/70 hover:bg-white/10 transition-colors">
            <Save className="w-4 h-4" />
            Save as Draft
          </button>
          <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-sm text-white font-medium shadow-lg transition-all">
            <Send className="w-4 h-4" />
            Submit for Review
          </button>
        </div>
      </div>
    </div>
  );
}
