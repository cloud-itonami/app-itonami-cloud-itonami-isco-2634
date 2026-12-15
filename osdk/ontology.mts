import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2634 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIntakeSession = defineObject({
  apiName: "IntakeSession",
  displayName: "Intake Session",
  pluralDisplayName: "Intake Sessions",
  description: "A single check-in and intake-form assistance session performed by the robotics actor for a patient.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    startedAt: ts(),
    endedAt: ts(),
    status: str(),
    robotActorId: str(),
    consentObtained: bool(),
    actorId: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntakeForm = defineObject({
  apiName: "IntakeForm",
  displayName: "Intake Form",
  pluralDisplayName: "Intake Forms",
  description: "The structured intake questionnaire filled during a session, containing demographic and psychological screening data.",
  primaryKeyPropertyApiName: "formId",
  titlePropertyApiName: "formId",
  implementsInterfaces: interfaceMapping,
  properties: {
    formId: str(),
    submittedAt: ts(),
    completionPercent: dbl(),
    screeningScore: int(),
    crisisFlag: bool(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPsychologyGovernor = defineObject({
  apiName: "PsychologyGovernor",
  displayName: "Psychology Governor",
  pluralDisplayName: "Psychology Governors",
  description: "The independent governance layer that gates actor-proposed actions, requiring human sign-off for high or safety-critical operations.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    policyVersion: str(),
    humanSignoffRequired: bool(),
    lastPolicyUpdate: ts(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsentRecord = defineObject({
  apiName: "ConsentRecord",
  displayName: "Consent Record",
  pluralDisplayName: "Consent Records",
  description: "A stored record of patient consent obtained during intake, maintained locally by the practice rather than in external SaaS.",
  primaryKeyPropertyApiName: "consentId",
  titlePropertyApiName: "consentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    consentId: str(),
    obtainedAt: ts(),
    consentType: str(),
    signatureHash: str(),
    revoked: bool(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotActor = defineObject({
  apiName: "RobotActor",
  displayName: "Robot Actor",
  pluralDisplayName: "Robot Actors",
  description: "The autonomous robotics agent that performs waiting-room check-in and intake-form assistance under governor supervision.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    actorName: str(),
    capabilityLevel: str(),
    lastHeartbeat: ts(),
    online: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "An audit-logged decision record produced by the Psychology Governor when gating an actor-proposed action.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decidedAt: ts(),
    outcome: str(),
    riskLevel: str(),
    humanApproverId: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSessionContainsIntakeForm = defineLink({
  apiName: "sessionContainsIntakeForm",
  one: {
    object: objIntakeSession,
    metadata: {
      apiName: "intakeForms",
      displayName: "intakeForms",
      pluralDisplayName: "intakeForms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntakeForm,
    metadata: {
      apiName: "parentSession",
      displayName: "parentSession",
      pluralDisplayName: "parentSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkSessionProducesConsentRecord = defineLink({
  apiName: "sessionProducesConsentRecord",
  one: {
    object: objIntakeSession,
    metadata: {
      apiName: "consentRecords",
      displayName: "consentRecords",
      pluralDisplayName: "consentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsentRecord,
    metadata: {
      apiName: "parentSession",
      displayName: "parentSession",
      pluralDisplayName: "parentSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkRobotActorExecutedSession = defineLink({
  apiName: "robotActorExecutedSession",
  one: {
    object: objRobotActor,
    metadata: {
      apiName: "executedSessions",
      displayName: "executedSessions",
      pluralDisplayName: "executedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntakeSession,
    metadata: {
      apiName: "executingActor",
      displayName: "executingActor",
      pluralDisplayName: "executingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkGovernorIssuedDecision = defineLink({
  apiName: "governorIssuedDecision",
  one: {
    object: objPsychologyGovernor,
    metadata: {
      apiName: "issuedDecisions",
      displayName: "issuedDecisions",
      pluralDisplayName: "issuedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "issuingGovernor",
      displayName: "issuingGovernor",
      pluralDisplayName: "issuingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkDecisionGatesSession = defineLink({
  apiName: "decisionGatesSession",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "gatedSessions",
      displayName: "gatedSessions",
      pluralDisplayName: "gatedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntakeSession,
    metadata: {
      apiName: "gatingDecision",
      displayName: "gatingDecision",
      pluralDisplayName: "gatingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionStartIntakeSession = defineCreateObjectAction({
  objectType: objIntakeSession,
  apiName: "start-intake-session",
  displayName: "Start Intake Session",
  description: "Initiates a new intake session for a patient, assigning the robotics actor and setting status to active.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    startedAt: reqTs(),
    endedAt: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitIntakeForm = defineCreateObjectAction({
  objectType: objIntakeForm,
  apiName: "submit-intake-form",
  displayName: "Submit Intake Form",
  description: "Finalizes and submits the intake form, computing the screening score and flagging crisis indicators.",
  status: "active",
  parameterConfiguration: {
    formId: reqStr(),
    submittedAt: reqTs(),
    completionPercent: reqDbl(),
    screeningScore: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordConsent = defineCreateObjectAction({
  objectType: objConsentRecord,
  apiName: "record-consent",
  displayName: "Record Consent",
  description: "Captures and stores a patient consent record with cryptographic signature verification.",
  status: "active",
  parameterConfiguration: {
    consentId: reqStr(),
    obtainedAt: reqTs(),
    consentType: reqStr(),
    signatureHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "escalate-governance-decision",
  displayName: "Escalate Governance Decision",
  description: "Escalates a safety-critical or high-risk decision to require human sign-off before proceeding.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decidedAt: reqTs(),
    outcome: reqStr(),
    riskLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateRobotActor = defineCreateObjectAction({
  objectType: objRobotActor,
  apiName: "deactivate-robot-actor",
  displayName: "Deactivate Robot Actor",
  description: "Takes the robotics actor offline, preventing further session initiation or form assistance.",
  status: "active",
  parameterConfiguration: {
    actorId: reqStr(),
    actorName: reqStr(),
    capabilityLevel: reqStr(),
    lastHeartbeat: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
