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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7115 under ADR-2608130100 and ADR-0093.",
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

export const objCarpentryJob = defineObject({
  apiName: "CarpentryJob",
  displayName: "Carpentry Job",
  pluralDisplayName: "Carpentry Jobs",
  description: "A carpentry work order containing scope, actor requirements, and linked material allocations.",
  primaryKeyPropertyApiName: "jobId",
  titlePropertyApiName: "jobId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jobId: str(),
    title: str(),
    scopeDescription: str(),
    status: str(),
    estimatedHours: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialStockItem = defineObject({
  apiName: "MaterialStockItem",
  displayName: "Material Stock Item",
  pluralDisplayName: "Material Stock Items",
  description: "A registered material in the stock ledger with on-hand quantity and unit metadata.",
  primaryKeyPropertyApiName: "materialId",
  titlePropertyApiName: "materialId",
  implementsInterfaces: interfaceMapping,
  properties: {
    materialId: str(),
    materialName: str(),
    unitOfMeasure: str(),
    onHandQuantity: dbl(),
    unitCost: dbl(),
    lastRestockedAt: ts(),
    jobId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCuttingOperation = defineObject({
  apiName: "CuttingOperation",
  displayName: "Cutting Operation",
  pluralDisplayName: "Cutting Operations",
  description: "A proposed or approved cutting task linking a job to specific material and tooling.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    toolType: str(),
    proposedMaterialId: str(),
    proposedQuantity: dbl(),
    requiresHeightWork: bool(),
    approvalStatus: str(),
    jobId: str(),
    advisorId: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCarpentryAdvisor = defineObject({
  apiName: "CarpentryAdvisor",
  displayName: "Carpentry Advisor",
  pluralDisplayName: "Carpentry Advisors",
  description: "The langgraph advisor node that proposes cutting operations and material allocations for a job.",
  primaryKeyPropertyApiName: "advisorId",
  titlePropertyApiName: "advisorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    advisorId: str(),
    modelVersion: str(),
    lastRunAt: ts(),
    confidenceScore: dbl(),
    recommendationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCarpentryGovernor = defineObject({
  apiName: "CarpentryGovernor",
  displayName: "Carpentry Governor",
  pluralDisplayName: "Carpentry Governors",
  description: "The langgraph governor node that gates cutting operations against material-basis and stock-ceiling invariants.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    invariantChecksPassed: int(),
    invariantChecksFailed: int(),
    lastDecisionAt: ts(),
    humanApprovalRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyIncident = defineObject({
  apiName: "SafetyIncident",
  displayName: "Safety Incident",
  pluralDisplayName: "Safety Incidents",
  description: "A recorded safety event associated with a carpentry job or cutting operation.",
  primaryKeyPropertyApiName: "incidentId",
  titlePropertyApiName: "incidentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    incidentId: str(),
    incidentType: str(),
    severity: str(),
    reportedAt: ts(),
    resolved: bool(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkJobMaterialAllocation = defineLink({
  apiName: "jobMaterialAllocation",
  one: {
    object: objCarpentryJob,
    metadata: {
      apiName: "allocatedMaterials",
      displayName: "allocatedMaterials",
      pluralDisplayName: "allocatedMaterials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialStockItem,
    metadata: {
      apiName: "allocationJobs",
      displayName: "allocationJobs",
      pluralDisplayName: "allocationJobs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkJobCuttingOperations = defineLink({
  apiName: "jobCuttingOperations",
  one: {
    object: objCarpentryJob,
    metadata: {
      apiName: "cuttingOperations",
      displayName: "cuttingOperations",
      pluralDisplayName: "cuttingOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCuttingOperation,
    metadata: {
      apiName: "parentJob",
      displayName: "parentJob",
      pluralDisplayName: "parentJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkAdvisorRecommendations = defineLink({
  apiName: "advisorRecommendations",
  one: {
    object: objCarpentryAdvisor,
    metadata: {
      apiName: "recommendedOperations",
      displayName: "recommendedOperations",
      pluralDisplayName: "recommendedOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCuttingOperation,
    metadata: {
      apiName: "sourceAdvisor",
      displayName: "sourceAdvisor",
      pluralDisplayName: "sourceAdvisor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "advisorId",
});

export const linkGovernorDecisions = defineLink({
  apiName: "governorDecisions",
  one: {
    object: objCarpentryGovernor,
    metadata: {
      apiName: "governedOperations",
      displayName: "governedOperations",
      pluralDisplayName: "governedOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCuttingOperation,
    metadata: {
      apiName: "sourceGovernor",
      displayName: "sourceGovernor",
      pluralDisplayName: "sourceGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkOperationSafetyEvents = defineLink({
  apiName: "operationSafetyEvents",
  one: {
    object: objCuttingOperation,
    metadata: {
      apiName: "relatedIncidents",
      displayName: "relatedIncidents",
      pluralDisplayName: "relatedIncidents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyIncident,
    metadata: {
      apiName: "sourceOperation",
      displayName: "sourceOperation",
      pluralDisplayName: "sourceOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const actionApprovePoweredSawOperation = defineCreateObjectAction({
  objectType: objCuttingOperation,
  apiName: "approve-powered-saw-operation",
  displayName: "Approve Powered Saw Operation",
  description: "Approve a powered-saw cutting operation; always escalates to human sign-off regardless of confidence.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    toolType: reqStr(),
    proposedMaterialId: reqStr(),
    proposedQuantity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveHeightWork = defineCreateObjectAction({
  objectType: objCuttingOperation,
  apiName: "approve-height-work",
  displayName: "Approve Height Work",
  description: "Approve a cutting operation requiring work at height; always escalates to human sign-off.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    toolType: reqStr(),
    proposedMaterialId: reqStr(),
    proposedQuantity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectCuttingOperation = defineCreateObjectAction({
  objectType: objCuttingOperation,
  apiName: "reject-cutting-operation",
  displayName: "Reject Cutting Operation",
  description: "Reject a proposed cutting operation, typically due to material-basis or stock-ceiling invariant violation.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    toolType: reqStr(),
    proposedMaterialId: reqStr(),
    proposedQuantity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRestockMaterialItem = defineCreateObjectAction({
  objectType: objMaterialStockItem,
  apiName: "restock-material-item",
  displayName: "Restock Material Item",
  description: "Update the on-hand quantity of a material stock item after a restock event.",
  status: "active",
  parameterConfiguration: {
    materialId: reqStr(),
    materialName: reqStr(),
    unitOfMeasure: reqStr(),
    onHandQuantity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSafetyIncident = defineCreateObjectAction({
  objectType: objSafetyIncident,
  apiName: "resolve-safety-incident",
  displayName: "Resolve Safety Incident",
  description: "Mark a safety incident as resolved after corrective action has been taken.",
  status: "active",
  parameterConfiguration: {
    incidentId: reqStr(),
    incidentType: reqStr(),
    severity: reqStr(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
