"use client";

import { useState, useMemo } from "react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { StatusBadge } from "@/components/ui/status-badge";
import { Search, Filter } from "lucide-react";
import Link from "next/link";
import { contracts } from "@/lib/mock-data";
import {
  STATUS_LABELS,
  STATUS_VARIANTS,
  TYPE_LABELS,
  PRIORITY_VARIANTS,
} from "@/lib/contract-utils";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { ContractStatus, ContractType } from "@/types/contract";

export default function ContractsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ContractStatus | "all">(
    "all"
  );
  const [typeFilter, setTypeFilter] = useState<ContractType | "all">("all");
  const [sortBy, setSortBy] = useState<"title" | "value" | "endDate" | "updatedAt">("updatedAt");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const filtered = useMemo(() => {
    const result = contracts.filter((c) => {
      const matchesSearch =
        search === "" ||
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.counterparty.toLowerCase().includes(search.toLowerCase()) ||
        c.id.toLowerCase().includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || c.status === statusFilter;
      const matchesType = typeFilter === "all" || c.type === typeFilter;
      return matchesSearch && matchesStatus && matchesType;
    });

    result.sort((a, b) => {
      let cmp = 0;
      if (sortBy === "title") cmp = a.title.localeCompare(b.title);
      else if (sortBy === "value") cmp = a.value - b.value;
      else if (sortBy === "endDate")
        cmp = new Date(a.endDate).getTime() - new Date(b.endDate).getTime();
      else cmp = new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
      return sortDir === "desc" ? -cmp : cmp;
    });

    return result;
  }, [search, statusFilter, typeFilter, sortBy, sortDir]);

  const toggleSort = (field: typeof sortBy) => {
    if (sortBy === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortBy(field);
      setSortDir("desc");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-300">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-white mb-2">Contracts</h1>
        <p className="text-white/50">
          Manage and track all your contracts in one place.
        </p>
      </div>

      {/* Filters */}
      <GlassPanel padding="md" className="mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Search contracts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as ContractStatus | "all")
            }
            className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white/70 focus:outline-none focus:ring-2 focus:ring-purple-500/50 appearance-none cursor-pointer"
          >
            <option value="all">All Statuses</option>
            {Object.entries(STATUS_LABELS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>

          {/* Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) =>
              setTypeFilter(e.target.value as ContractType | "all")
            }
            className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white/70 focus:outline-none focus:ring-2 focus:ring-purple-500/50 appearance-none cursor-pointer"
          >
            <option value="all">All Types</option>
            {Object.entries(TYPE_LABELS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </GlassPanel>

      {/* Results count */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-white/40">
          {filtered.length} contract{filtered.length !== 1 ? "s" : ""} found
        </p>
        <div className="flex items-center gap-2">
          {(["updatedAt", "title", "value", "endDate"] as const).map((field) => (
            <button
              key={field}
              onClick={() => toggleSort(field)}
              className={`text-xs px-2.5 py-1.5 rounded-lg transition-colors ${
                sortBy === field
                  ? "bg-white/10 text-white"
                  : "text-white/40 hover:text-white/60 hover:bg-white/5"
              }`}
            >
              {field === "updatedAt"
                ? "Recent"
                : field === "endDate"
                  ? "Expiry"
                  : field.charAt(0).toUpperCase() + field.slice(1)}
              {sortBy === field && (
                <span className="ml-1">{sortDir === "asc" ? "↑" : "↓"}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Contracts List */}
      <div className="space-y-3">
        {filtered.map((contract) => (
          <Link key={contract.id} href={`/contracts/${contract.id}`}>
            <GlassPanel
              padding="md"
              rounded="xl"
              className="hover:bg-white/5 transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                {/* Left info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                    <span className="text-xs font-mono text-white/40">
                      {contract.id}
                    </span>
                    <StatusBadge
                      variant={STATUS_VARIANTS[contract.status]}
                      size="sm"
                      icon
                    >
                      {STATUS_LABELS[contract.status]}
                    </StatusBadge>
                    <StatusBadge
                      variant={PRIORITY_VARIANTS[contract.priority]}
                      size="sm"
                      uppercase={false}
                    >
                      {contract.priority}
                    </StatusBadge>
                  </div>
                  <h3 className="text-base font-medium text-white group-hover:text-white/90 truncate">
                    {contract.title}
                  </h3>
                  <div className="flex items-center gap-4 mt-1.5">
                    <span className="text-xs text-white/40">
                      {contract.counterparty}
                    </span>
                    <span className="text-xs text-white/20">|</span>
                    <span className="text-xs text-white/40">
                      {TYPE_LABELS[contract.type]}
                    </span>
                    <span className="text-xs text-white/20">|</span>
                    <span className="text-xs text-white/40">
                      {contract.department}
                    </span>
                  </div>
                </div>

                {/* Right info */}
                <div className="text-right shrink-0 hidden sm:block">
                  {contract.value > 0 && (
                    <p className="text-sm font-semibold text-white/80">
                      {formatCurrency(contract.value)}
                    </p>
                  )}
                  <p className="text-xs text-white/40 mt-1">
                    {formatDate(contract.startDate)} -{" "}
                    {formatDate(contract.endDate)}
                  </p>
                  <p className="text-xs text-white/30 mt-0.5">
                    Updated {formatDate(contract.updatedAt)}
                  </p>
                </div>
              </div>
            </GlassPanel>
          </Link>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Filter className="w-12 h-12 text-white/20 mx-auto mb-4" />
            <p className="text-white/50 text-lg">No contracts found</p>
            <p className="text-white/30 text-sm mt-1">
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
