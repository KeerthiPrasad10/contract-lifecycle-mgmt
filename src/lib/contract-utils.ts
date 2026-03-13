import type { ContractStatus, ContractType, Priority } from "@/types/contract";
import type { StatusVariant } from "@/components/ui/status-badge";

export const STATUS_LABELS: Record<ContractStatus, string> = {
  draft: "Draft",
  pending_review: "Pending Review",
  in_negotiation: "In Negotiation",
  pending_approval: "Pending Approval",
  approved: "Approved",
  active: "Active",
  expiring_soon: "Expiring Soon",
  expired: "Expired",
  terminated: "Terminated",
  renewed: "Renewed",
};

export const STATUS_VARIANTS: Record<ContractStatus, StatusVariant> = {
  draft: "neutral",
  pending_review: "info",
  in_negotiation: "warning",
  pending_approval: "warning",
  approved: "success",
  active: "success",
  expiring_soon: "error",
  expired: "default",
  terminated: "error",
  renewed: "info",
};

export const TYPE_LABELS: Record<ContractType, string> = {
  service_agreement: "Service Agreement",
  nda: "NDA",
  master_service: "Master Service Agreement",
  sow: "Statement of Work",
  amendment: "Amendment",
  purchase_order: "Purchase Order",
  license: "License Agreement",
  lease: "Lease",
  construction: "Construction Contract",
  warranty: "Warranty",
};

export const PRIORITY_VARIANTS: Record<Priority, StatusVariant> = {
  low: "neutral",
  medium: "info",
  high: "warning",
  critical: "error",
};

export const LIFECYCLE_STAGES: ContractStatus[] = [
  "draft",
  "pending_review",
  "in_negotiation",
  "pending_approval",
  "approved",
  "active",
];
