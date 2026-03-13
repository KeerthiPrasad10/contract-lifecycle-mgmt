export type ContractStatus =
  | "draft"
  | "pending_review"
  | "in_negotiation"
  | "pending_approval"
  | "approved"
  | "active"
  | "expiring_soon"
  | "expired"
  | "terminated"
  | "renewed";

export type ContractType =
  | "service_agreement"
  | "nda"
  | "master_service"
  | "sow"
  | "amendment"
  | "purchase_order"
  | "license"
  | "lease"
  | "construction"
  | "warranty";

export type Priority = "low" | "medium" | "high" | "critical";

export interface Contract {
  id: string;
  title: string;
  type: ContractType;
  status: ContractStatus;
  priority: Priority;
  counterparty: string;
  value: number;
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
  owner: string;
  department: string;
  description: string;
  tags: string[];
  documentUrl?: string;
}

export interface Approval {
  id: string;
  contractId: string;
  contractTitle: string;
  requestedBy: string;
  requestedAt: string;
  approver: string;
  status: "pending" | "approved" | "rejected";
  comments?: string;
  priority: Priority;
}

export interface Template {
  id: string;
  name: string;
  type: ContractType;
  description: string;
  lastUsed: string;
  usageCount: number;
  createdBy: string;
}

export interface ActivityItem {
  id: string;
  action: string;
  contractTitle: string;
  contractId: string;
  user: string;
  timestamp: string;
  type: "created" | "updated" | "approved" | "rejected" | "signed" | "expired" | "comment";
}
