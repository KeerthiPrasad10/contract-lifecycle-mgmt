"use client";

import { GlassPanel } from "@/components/ui/glass-panel";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  FileText,
  Copy,
  Plus,
  Clock,
  BarChart3,
  User,
} from "lucide-react";
import Link from "next/link";
import { templates } from "@/lib/mock-data";
import { TYPE_LABELS } from "@/lib/contract-utils";
import { formatDate } from "@/lib/utils";

export default function TemplatesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-300">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-white mb-2">Templates</h1>
          <p className="text-white/50">
            Pre-built contract templates to streamline contract creation.
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-sm text-white font-medium shadow-lg transition-all">
          <Plus className="w-4 h-4" />
          New Template
        </button>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {templates.map((template) => (
          <GlassPanel
            key={template.id}
            padding="lg"
            rounded="xl"
            className="hover:bg-white/5 transition-colors group"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-indigo-400" />
              </div>
              <StatusBadge variant="info" size="sm" uppercase={false}>
                {TYPE_LABELS[template.type]}
              </StatusBadge>
            </div>

            {/* Content */}
            <h3 className="text-base font-medium text-white mb-2 group-hover:text-indigo-400 transition-colors">
              {template.name}
            </h3>
            <p className="text-sm text-white/50 mb-4 line-clamp-2">
              {template.description}
            </p>

            {/* Metadata */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-xs text-white/40">
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Used {template.usageCount} times</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/40">
                <Clock className="w-3.5 h-3.5" />
                <span>Last used {formatDate(template.lastUsed)}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/40">
                <User className="w-3.5 h-3.5" />
                <span>{template.createdBy}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 pt-3 border-t border-white/5">
              <Link
                href={`/contracts/new?template=${template.id}`}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-400 hover:bg-indigo-500/20 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                Use Template
              </Link>
              <button className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs text-white/50 hover:bg-white/10 transition-colors">
                <Copy className="w-3.5 h-3.5" />
                Duplicate
              </button>
            </div>
          </GlassPanel>
        ))}
      </div>
    </div>
  );
}
