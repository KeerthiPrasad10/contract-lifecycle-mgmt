"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { GlassPanel } from "@/components/ui/glass-panel";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  ArrowLeft,
  Calendar,
  DollarSign,
  Building2,
  User,
  Clock,
  FileText,
  CheckCircle,
  Edit,
  Send,
  Trash2,
} from "lucide-react";
import { contracts } from "@/lib/mock-data";
import {
  STATUS_LABELS,
  STATUS_VARIANTS,
  TYPE_LABELS,
  PRIORITY_VARIANTS,
  LIFECYCLE_STAGES,
} from "@/lib/contract-utils";
import { formatCurrency, formatDate, getDaysUntil } from "@/lib/utils";

export default function ContractDetailPage() {
  const params = useParams();
  const contract = contracts.find((c) => c.id === params.id);

  if (!contract) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-20">
          <FileText className="w-16 h-16 text-white/20 mx-auto mb-4" />
          <h2 className="text-xl text-white/70 mb-2">Contract not found</h2>
          <Link
            href="/contracts"
            className="text-indigo-400 hover:text-indigo-300 text-sm"
          >
            Back to contracts
          </Link>
        </div>
      </div>
    );
  }

  const daysLeft = getDaysUntil(contract.endDate);
  const currentStageIndex = LIFECYCLE_STAGES.indexOf(
    contract.status as (typeof LIFECYCLE_STAGES)[number]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-300">
      {/* Back nav */}
      <Link
        href="/contracts"
        className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white/70 transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Contracts
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <span className="text-sm font-mono text-white/40">
              {contract.id}
            </span>
            <StatusBadge
              variant={STATUS_VARIANTS[contract.status]}
              icon
            >
              {STATUS_LABELS[contract.status]}
            </StatusBadge>
            <StatusBadge
              variant={PRIORITY_VARIANTS[contract.priority]}
              uppercase={false}
            >
              {contract.priority} priority
            </StatusBadge>
          </div>
          <h1 className="text-2xl font-semibold text-white">
            {contract.title}
          </h1>
          <p className="text-white/50 mt-1">{contract.counterparty}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white/70 hover:bg-white/10 transition-colors">
            <Edit className="w-4 h-4" />
            Edit
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-500/20 border border-indigo-500/30 text-sm text-indigo-400 hover:bg-indigo-500/30 transition-colors">
            <Send className="w-4 h-4" />
            Submit for Approval
          </button>
        </div>
      </div>

      {/* Lifecycle Progress */}
      {currentStageIndex >= 0 && (
        <GlassPanel className="mb-6" padding="lg">
          <h3 className="text-sm font-medium text-white/50 mb-4">
            Lifecycle Progress
          </h3>
          <div className="flex items-center gap-1">
            {LIFECYCLE_STAGES.map((stage, i) => {
              const isCompleted = i < currentStageIndex;
              const isCurrent = i === currentStageIndex;
              return (
                <div key={stage} className="flex-1 flex items-center gap-1">
                  <div className="flex-1">
                    <div
                      className={`h-2 rounded-full transition-colors ${
                        isCompleted
                          ? "bg-emerald-500"
                          : isCurrent
                            ? "bg-indigo-500"
                            : "bg-white/10"
                      }`}
                    />
                    <p
                      className={`text-[10px] mt-1.5 ${
                        isCurrent
                          ? "text-indigo-400 font-medium"
                          : isCompleted
                            ? "text-emerald-400/60"
                            : "text-white/30"
                      }`}
                    >
                      {STATUS_LABELS[stage]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </GlassPanel>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <GlassPanel title="Description">
            <p className="text-sm text-white/70 leading-relaxed">
              {contract.description}
            </p>
          </GlassPanel>

          {/* Key Dates */}
          <GlassPanel title="Key Dates">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-white/40" />
                  <span className="text-xs text-white/40">Start Date</span>
                </div>
                <p className="text-sm font-medium text-white">
                  {formatDate(contract.startDate)}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-white/40" />
                  <span className="text-xs text-white/40">End Date</span>
                </div>
                <p className="text-sm font-medium text-white">
                  {formatDate(contract.endDate)}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-white/40" />
                  <span className="text-xs text-white/40">Time Remaining</span>
                </div>
                <p
                  className={`text-sm font-medium ${
                    daysLeft <= 30
                      ? "text-rose-400"
                      : daysLeft <= 90
                        ? "text-amber-400"
                        : "text-emerald-400"
                  }`}
                >
                  {daysLeft > 0 ? `${daysLeft} days` : "Expired"}
                </p>
              </div>
            </div>
          </GlassPanel>

          {/* Tags */}
          <GlassPanel title="Tags">
            <div className="flex flex-wrap gap-2">
              {contract.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white/60"
                >
                  {tag}
                </span>
              ))}
            </div>
          </GlassPanel>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contract Value */}
          {contract.value > 0 && (
            <GlassPanel>
              <div className="flex items-center gap-3 mb-2">
                <DollarSign className="w-5 h-5 text-indigo-400" />
                <span className="text-sm text-white/50">Contract Value</span>
              </div>
              <p className="text-3xl font-semibold text-white">
                {formatCurrency(contract.value)}
              </p>
            </GlassPanel>
          )}

          {/* Details */}
          <GlassPanel title="Details">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4 text-white/30" />
                <div>
                  <p className="text-xs text-white/40">Type</p>
                  <p className="text-sm text-white/80">
                    {TYPE_LABELS[contract.type]}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Building2 className="w-4 h-4 text-white/30" />
                <div>
                  <p className="text-xs text-white/40">Department</p>
                  <p className="text-sm text-white/80">
                    {contract.department}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <User className="w-4 h-4 text-white/30" />
                <div>
                  <p className="text-xs text-white/40">Owner</p>
                  <p className="text-sm text-white/80">{contract.owner}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Building2 className="w-4 h-4 text-white/30" />
                <div>
                  <p className="text-xs text-white/40">Counterparty</p>
                  <p className="text-sm text-white/80">
                    {contract.counterparty}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-white/30" />
                <div>
                  <p className="text-xs text-white/40">Last Updated</p>
                  <p className="text-sm text-white/80">
                    {formatDate(contract.updatedAt)}
                  </p>
                </div>
              </div>
            </div>
          </GlassPanel>

          {/* Actions */}
          <GlassPanel title="Actions">
            <div className="space-y-2">
              <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 text-sm text-white/70 transition-colors">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                Mark as Reviewed
              </button>
              <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 text-sm text-white/70 transition-colors">
                <Send className="w-4 h-4 text-indigo-400" />
                Send for Signature
              </button>
              <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-rose-500/5 text-sm text-rose-400/70 transition-colors">
                <Trash2 className="w-4 h-4" />
                Terminate Contract
              </button>
            </div>
          </GlassPanel>
        </div>
      </div>
    </div>
  );
}
