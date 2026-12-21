/* Public release configuration; never put secrets or internal source records here. */
window.THE_PALM_EVIDENCE_POLICY = Object.freeze({
  release: "PALM-AI-P0",
  localAssistantEnabled: true,
  // Fail closed until an independently reviewed, public-approved index is ready.
  retrievalEnabled: false,
  backendEnabled: false,
  allowedVisibility: "public",
  requiredApproval: "approved"
});
