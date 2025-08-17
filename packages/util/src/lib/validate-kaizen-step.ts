interface ValidateKaizenStepParams {
  currentStatus: "OPEN" | "REVISE" | "CLOSED";
  currentVerificationStatus: "NOT_OK" | "NOT_VERIFIED" | "OK";
  nextStatus: "OPEN" | "REVISE" | "CLOSED";
  nextVerificationStatus: "NOT_OK" | "NOT_VERIFIED" | "OK";
  type: "MAINTENANCE" | "PRODUCTION";
}

export function validateKaizenStep({
  currentStatus,
  currentVerificationStatus,
  nextStatus,
  nextVerificationStatus,
  type,
}: ValidateKaizenStepParams): { isValid: boolean; message?: string } {
  // Initial state - After creating kaizen (OPEN/NOT_OK)
  if (currentStatus === "OPEN" && currentVerificationStatus === "NOT_OK") {
    // Can only move to CLOSED/NOT_VERIFIED after inputting improvement
    if (nextStatus === "CLOSED" && nextVerificationStatus === "NOT_VERIFIED") {
      return { isValid: true };
    }
    return {
      isValid: false,
      message: type === "PRODUCTION"
        ? "Operator must input improvement details to submit for review (CLOSED/NOT_VERIFIED)"
        : "Technician must input improvement details to submit for review (CLOSED/NOT_VERIFIED)",
    };
  }

  // Review state - After improvement submitted (CLOSED/NOT_VERIFIED)
  if (currentStatus === "CLOSED" && currentVerificationStatus === "NOT_VERIFIED") {
    // Can move to either CLOSED/OK (if approved) or REVISE/NOT_OK (if rejected)
    if (nextStatus === "CLOSED" && nextVerificationStatus === "OK") {
      return { isValid: true };
    }
    if (nextStatus === "REVISE" && nextVerificationStatus === "NOT_OK") {
      return { isValid: true };
    }
    return {
      isValid: false,
      message: type === "PRODUCTION"
        ? "SPV must review and either approve (CLOSED/OK) or reject for revision (REVISE/NOT_OK)"
        : "Operator must review and either approve (CLOSED/OK) or reject for revision (REVISE/NOT_OK)",
    };
  }

  // Revision state - After rejection (REVISE/NOT_OK)
  if (currentStatus === "REVISE" && currentVerificationStatus === "NOT_OK") {
    // Must input new improvement to move back to CLOSED/NOT_VERIFIED
    if (nextStatus === "CLOSED" && nextVerificationStatus === "NOT_VERIFIED") {
      return { isValid: true };
    }
    return {
      isValid: false,
      message: type === "PRODUCTION"
        ? "Operator must input new improvement details to submit for review again (CLOSED/NOT_VERIFIED)"
        : "Technician must input new improvement details to submit for review again (CLOSED/NOT_VERIFIED)",
    };
  }

  // Final state - After approval (CLOSED/OK)
  if (currentStatus === "CLOSED" && currentVerificationStatus === "OK") {
    return {
      isValid: false,
      message: "Kaizen has been approved and completed - no further changes allowed",
    };
  }

  return {
    isValid: false,
    message: "Invalid state transition",
  };
}
