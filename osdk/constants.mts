export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2634" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-263-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.psychologypracticeisco2634" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2634" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Psychology Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an ISCO-08 2634 independent psychology practice where a robotics intake-support actor proposes actions under a Psychology Governor that gates safety-critical decisions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/psychology-practice-isco-2634-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IntakeSession": "sessionId",
  "IntakeForm": "formId",
  "PsychologyGovernor": "governorId",
  "ConsentRecord": "consentId",
  "RobotActor": "actorId",
  "GovernanceDecision": "decisionId"
} as const;
export const ACTION_BINDINGS = {
  "start-intake-session": {
    "objectType": "IntakeSession",
    "primaryKey": "sessionId"
  },
  "submit-intake-form": {
    "objectType": "IntakeForm",
    "primaryKey": "formId"
  },
  "record-consent": {
    "objectType": "ConsentRecord",
    "primaryKey": "consentId"
  },
  "escalate-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "deactivate-robot-actor": {
    "objectType": "RobotActor",
    "primaryKey": "actorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
