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
    return <Badge tone="pending">Inspected · legacy outcome</Badge>;
  }
  if (status === "Details reviewed") {
    return <Badge tone="pending">Details reviewed · legacy outcome</Badge>;
  }
  if (status === "Not inspected") {
    return <Badge tone="not-inspected">Not inspected</Badge>;
  }
  if (status === "Not reviewed") {
    return <Badge tone="agent-not-reviewed">Not reviewed</Badge>;
  }
  if (status === "Pending review") {
    return <Badge tone="pending" dot>Pending review</Badge>;
  }
  if (status === "Verified") {
    return <Badge tone="agent-reviewed" dot>Verified</Badge>;
  }
  if (status === "Rejected") {
    return <Badge tone="rejected" dot>Rejected</Badge>;
  }
  if (status === "Inspection scheduled") {
    return <Badge tone="pending" dot>Inspection scheduled</Badge>;
  }
  if (status === "Inspection in progress") {
    return <Badge tone="pending" dot>Inspection in progress</Badge>;
  }
  if (status === "Failed") {
    return <Badge tone="rejected" dot>Failed</Badge>;
  }
  return <Badge tone="agent-not-reviewed">{status || "Not reviewed"}</Badge>;
}
