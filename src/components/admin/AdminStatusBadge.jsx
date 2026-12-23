import { Badge } from "../ui/Badge";

export function AdminStatusBadge({ status }) {
  if (status === "Published") {
    return <Badge tone="agent-reviewed" dot>Published</Badge>;
  }
  if (status === "Pending review") {
    return <Badge tone="pending" dot>Pending review</Badge>;
  }
  if (status === "Rejected") {
    return <Badge tone="rejected" dot>Rejected</Badge>;
  }
  if (status === "Returned for Correction") {
    return <Badge tone="pending" dot>Returned for correction</Badge>;
  }
  if (status === "Draft") {
    return <Badge tone="neutral" dot>Draft</Badge>;
  }
  if (status === "Reviewed") {
    return <Badge tone="agent-reviewed">Reviewed</Badge>;
  }
  if (status === "Inspected") {
    return <Badge tone="inspected">Inspected</Badge>;
  }
  if (status === "Details reviewed") {
    return <Badge tone="agent-reviewed">Reviewed</Badge>;
  }
  if (status === "Not inspected") {
    return <Badge tone="not-inspected">Not inspected</Badge>;
  }
  return <Badge tone="agent-not-reviewed">{status || "Not reviewed"}</Badge>;
}
