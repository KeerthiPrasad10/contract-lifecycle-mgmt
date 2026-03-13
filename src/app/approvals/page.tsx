"use client";

import { GlassPanel } from "@/components/ui/glass-panel";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  CheckCircle,
  XCircle,
  Clock,
  MessageSquare,
} from "lucide-react";
import Link from "next/link";
import { approvals } from "@/lib/mock-data";
import { PRIORITY_VARIANTS } from "@/lib/contract-utils";
import { formatDate } from "@/lib/utils";

const APPROVAL_VARIANTS = {
  pending: "warning" as const,
  approved: "success" as const,
  rejected: "error" as const,
};

const APPROVAL_LABELS = {
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
};

export default function ApprovalsPage() {
  const pendingCount = approvals.filter((a) => a.status === "pending").length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-300">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-white mb-2">Approvals</h1>
        <p className="text-white/50">
          Review and manage contract approval requests.{" "}
          {pendingCount > 0 && (
            <span className="text-amber-400">
              {pendingCount} pending your review.
            </span>
          )}
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 mb-6 p-1 glass-panel rounded-xl w-fit">
        {(["all", "pending", "approved", "rejected"] as const).map((tab) => (
          <button
            key={tab}
            className="px-4 py-2 rounded-lg text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition-all capitalize"
          >
            {tab}
            {tab === "pending" && pendingCount > 0 && (
              <span className="ml-2 px-1.5 py-0.5 text-[10px] rounded-full bg-amber-500/20 text-amber-400">
                {pendingCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Approvals List */}
      <div className="space-y-4">
        {approvals.map((approval) => (
          <GlassPanel key={approval.id} padding="lg" rounded="xl">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
              {/* Icon */}
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  approval.status === "pending"
                    ? "bg-amber-500/10"
                    : approval.status === "approved"
                      ? "bg-emerald-500/10"
                      : "bg-rose-500/10"
                }`}
              >
                {approval.status === "pending" ? (
                  <Clock className="w-5 h-5 text-amber-400" />
                ) : approval.status === "approved" ? (
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-400" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1 flex-wrap">
                  <span className="text-xs font-mono text-white/40">
                    {approval.id}
                  </span>
                  <StatusBadge
                    variant={APPROVAL_VARIANTS[approval.status]}
                    size="sm"
                    icon
                  >
                    {APPROVAL_LABELS[approval.status]}
                  </StatusBadge>
                  <StatusBadge
                    variant={PRIORITY_VARIANTS[approval.priority]}
                    size="sm"
                    uppercase={false}
                  >
                    {approval.priority}
                  </StatusBadge>
                </div>

                <Link
                  href={`/contracts/${approval.contractId}`}
                  className="text-base font-medium text-white hover:text-indigo-400 transition-colors"
                >
                  {approval.contractTitle}
                </Link>

                <div className="flex items-center gap-4 mt-2 text-xs text-white/40">
                  <span>Requested by {approval.requestedBy}</span>
                  <span className="text-white/20">|</span>
                  <span>Approver: {approval.approver}</span>
                  <span className="text-white/20">|</span>
                  <span>{formatDate(approval.requestedAt)}</span>
                </div>

                {approval.comments && (
                  <div className="mt-3 flex items-start gap-2 p-3 rounded-lg bg-white/[0.02] border border-white/5">
                    <MessageSquare className="w-4 h-4 text-white/30 mt-0.5 shrink-0" />
                    <p className="text-sm text-white/60">{approval.comments}</p>
                  </div>
                )}
              </div>

              {/* Actions */}
              {approval.status === "pending" && (
                <div className="flex items-center gap-2 shrink-0">
                  <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-sm text-emerald-400 hover:bg-emerald-500/20 transition-colors">
                    <CheckCircle className="w-4 h-4" />
                    Approve
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-sm text-rose-400 hover:bg-rose-500/20 transition-colors">
                    <XCircle className="w-4 h-4" />
                    Reject
                  </button>
                </div>
              )}
            </div>
          </GlassPanel>
        ))}
      </div>
    </div>
  );
}
