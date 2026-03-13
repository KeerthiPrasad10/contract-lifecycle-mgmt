"use client";

import { GlassPanel } from "@/components/ui/glass-panel";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  FileText,
  Clock,
  AlertTriangle,
  DollarSign,
  ArrowRight,
  Activity,
} from "lucide-react";
import Link from "next/link";
import { contracts, recentActivity } from "@/lib/mock-data";
import {
  STATUS_LABELS,
  STATUS_VARIANTS,
} from "@/lib/contract-utils";
import { formatCurrency, formatDate, getDaysUntil } from "@/lib/utils";

export default function DashboardPage() {
  const activeContracts = contracts.filter((c) => c.status === "active").length;
  const pendingApproval = contracts.filter(
    (c) => c.status === "pending_approval" || c.status === "pending_review"
  ).length;
  const expiringSoon = contracts.filter(
    (c) => c.status === "expiring_soon"
  ).length;
  const totalValue = contracts.reduce((sum, c) => sum + c.value, 0);

  const stats = [
    {
      label: "Active Contracts",
      value: activeContracts,
      icon: FileText,
      color: "text-emerald-400",
      bgColor: "bg-emerald-500/10",
    },
    {
      label: "Pending Approval",
      value: pendingApproval,
      icon: Clock,
      color: "text-amber-400",
      bgColor: "bg-amber-500/10",
    },
    {
      label: "Expiring Soon",
      value: expiringSoon,
      icon: AlertTriangle,
      color: "text-rose-400",
      bgColor: "bg-rose-500/10",
    },
    {
      label: "Total Value",
      value: formatCurrency(totalValue),
      icon: DollarSign,
      color: "text-indigo-400",
      bgColor: "bg-indigo-500/10",
    },
  ];

  const activityIcons: Record<string, string> = {
    created: "text-emerald-400",
    updated: "text-indigo-400",
    approved: "text-emerald-400",
    rejected: "text-rose-400",
    signed: "text-purple-400",
    expired: "text-amber-400",
    comment: "text-white/50",
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-300">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-white mb-2">Dashboard</h1>
        <p className="text-white/50">
          Overview of your contract portfolio and recent activity.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <GlassPanel key={stat.label} padding="lg">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-white/50 mb-1">{stat.label}</p>
                  <p className="text-2xl font-semibold text-white">
                    {stat.value}
                  </p>
                </div>
                <div
                  className={`w-10 h-10 rounded-xl ${stat.bgColor} flex items-center justify-center`}
                >
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
              </div>
            </GlassPanel>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Contracts needing attention */}
        <div className="lg:col-span-2">
          <GlassPanel
            title="Contracts Requiring Attention"
            titleAction={
              <Link
                href="/contracts"
                className="text-sm text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
              >
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            }
          >
            <div className="space-y-3">
              {contracts
                .filter((c) =>
                  [
                    "pending_review",
                    "pending_approval",
                    "in_negotiation",
                    "expiring_soon",
                  ].includes(c.status)
                )
                .slice(0, 5)
                .map((contract) => (
                  <Link
                    key={contract.id}
                    href={`/contracts/${contract.id}`}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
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
                      </div>
                      <p className="text-sm font-medium text-white group-hover:text-white/90 truncate">
                        {contract.title}
                      </p>
                      <p className="text-xs text-white/40 mt-0.5">
                        {contract.counterparty} &middot; {contract.department}
                      </p>
                    </div>
                    <div className="text-right ml-4 shrink-0">
                      {contract.value > 0 && (
                        <p className="text-sm font-medium text-white/70">
                          {formatCurrency(contract.value)}
                        </p>
                      )}
                      <p className="text-xs text-white/40">
                        {getDaysUntil(contract.endDate) > 0
                          ? `${getDaysUntil(contract.endDate)} days left`
                          : "Expired"}
                      </p>
                    </div>
                  </Link>
                ))}
            </div>
          </GlassPanel>
        </div>

        {/* Recent Activity */}
        <div>
          <GlassPanel
            title="Recent Activity"
            titleAction={
              <Activity className="w-4 h-4 text-white/30" />
            }
          >
            <div className="space-y-4">
              {recentActivity.slice(0, 6).map((item) => (
                <div key={item.id} className="flex gap-3">
                  <div
                    className={`w-2 h-2 rounded-full mt-2 shrink-0 ${
                      activityIcons[item.type]?.replace("text-", "bg-") ||
                      "bg-white/30"
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-sm text-white/80">
                      <span className="font-medium text-white">
                        {item.user}
                      </span>{" "}
                      {item.action}
                    </p>
                    <Link
                      href={`/contracts/${item.contractId}`}
                      className="text-xs text-indigo-400 hover:text-indigo-300 truncate block"
                    >
                      {item.contractTitle}
                    </Link>
                    <p className="text-xs text-white/30 mt-0.5">
                      {formatDate(item.timestamp)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </GlassPanel>
        </div>
      </div>

      {/* Contract Value by Status */}
      <div className="mt-6">
        <GlassPanel title="Portfolio Overview">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {(
              [
                "active",
                "pending_approval",
                "in_negotiation",
                "expiring_soon",
                "draft",
              ] as const
            ).map((status) => {
              const filtered = contracts.filter((c) => c.status === status);
              const value = filtered.reduce((sum, c) => sum + c.value, 0);
              return (
                <div
                  key={status}
                  className="text-center p-4 rounded-xl bg-white/[0.02] border border-white/5"
                >
                  <StatusBadge
                    variant={STATUS_VARIANTS[status]}
                    size="sm"
                    uppercase={false}
                  >
                    {STATUS_LABELS[status]}
                  </StatusBadge>
                  <p className="text-2xl font-semibold text-white mt-3">
                    {filtered.length}
                  </p>
                  <p className="text-xs text-white/40 mt-1">
                    {formatCurrency(value)}
                  </p>
                </div>
              );
            })}
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
