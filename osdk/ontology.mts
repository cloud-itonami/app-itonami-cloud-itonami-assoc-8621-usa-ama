import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objRuleStatement = defineObject({
  apiName: "RuleStatement",
  displayName: "Rule Statement",
  pluralDisplayName: "Rule Statements",
  description: "A single rule or policy statement published by the AMA within the ISIC 8621 taxonomy scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    statementCode: str(),
    title: str(),
    bodyText: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "An obligation derived from one or more rule statements that a member entity must satisfy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationCode: str(),
    description: str(),
    severity: str(),
    deadlineDays: int(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberEntity = defineObject({
  apiName: "MemberEntity",
  displayName: "Member Entity",
  pluralDisplayName: "Member Entitys",
  description: "An entity (individual physician, practice, or organisation) that is a member of the AMA and subject to its rule catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberNumber: str(),
    legalName: str(),
    jurisdictionCode: str(),
    membershipSince: ts(),
    annualDues: dbl(),
    isGoodStanding: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only record of a governance action or compliance event within the rule catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTimestamp: ts(),
    actorId: str(),
    actionType: str(),
    payloadHash: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIsicTaxonomyNode = defineObject({
  apiName: "IsicTaxonomyNode",
  displayName: "ISIC Taxonomy Node",
  pluralDisplayName: "ISIC Taxonomy Nodes",
  description: "A node in the International Standard Industrial Classification (ISIC) tree that scopes rule statements to an industry segment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isicCode: str(),
    label: str(),
    parentCode: str(),
    depth: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPolicyStatement = defineObject({
  apiName: "PolicyStatement",
  displayName: "Policy Statement",
  pluralDisplayName: "Policy Statements",
  description: "A high-level policy directive issued by the AMA governing board that frames or constrains the rule statements beneath it.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyCode: str(),
    title: str(),
    adoptedDate: ts(),
    scopeDescription: str(),
    reviewIntervalMonths: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRuleStatementBelongsToPolicy = defineLink({
  apiName: "ruleStatementBelongsToPolicy",
  one: {
    object: objRuleStatement,
    metadata: {
      apiName: "ruleStatements",
      displayName: "ruleStatements",
      pluralDisplayName: "ruleStatements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPolicyStatement,
    metadata: {
      apiName: "policyStatement",
      displayName: "policyStatement",
      pluralDisplayName: "policyStatement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceObligationDerivesFromRule = defineLink({
  apiName: "complianceObligationDerivesFromRule",
  one: {
    object: objComplianceObligation,
    metadata: {
      apiName: "complianceObligations",
      displayName: "complianceObligations",
      pluralDisplayName: "complianceObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRuleStatement,
    metadata: {
      apiName: "ruleStatement",
      displayName: "ruleStatement",
      pluralDisplayName: "ruleStatement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberEntitySubjectToObligation = defineLink({
  apiName: "memberEntitySubjectToObligation",
  one: {
    object: objMemberEntity,
    metadata: {
      apiName: "complianceObligations",
      displayName: "complianceObligations",
      pluralDisplayName: "complianceObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "memberEntity",
      displayName: "memberEntity",
      pluralDisplayName: "memberEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryRecordsAction = defineLink({
  apiName: "auditEntryRecordsAction",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRuleStatement,
    metadata: {
      apiName: "ruleStatementRef4",
      displayName: "ruleStatementRef4",
      pluralDisplayName: "ruleStatementRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuleStatementScopedByTaxonomy = defineLink({
  apiName: "ruleStatementScopedByTaxonomy",
  one: {
    object: objRuleStatement,
    metadata: {
      apiName: "ruleStatementsViaRuleStatementScopedByTaxonomy",
      displayName: "ruleStatementsViaRuleStatementScopedByTaxonomy",
      pluralDisplayName: "ruleStatementsViaRuleStatementScopedByTaxonomy",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIsicTaxonomyNode,
    metadata: {
      apiName: "isicTaxonomyNode",
      displayName: "isicTaxonomyNode",
      pluralDisplayName: "isicTaxonomyNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPromulgateRuleStatement = defineCreateObjectAction({
  objectType: objRuleStatement,
  apiName: "promulgate-rule-statement",
  displayName: "Promulgate Rule Statement",
  description: "Publishes a new rule statement into the catalog, assigns a statement code, and creates an audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    statementCode: reqStr(),
    title: reqStr(),
    bodyText: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillComplianceObligation = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "fulfill-compliance-obligation",
  displayName: "Fulfil Compliance Obligation",
  description: "Marks a compliance obligation as fulfilled for a member entity and records the event in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationCode: reqStr(),
    description: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMemberEntity = defineCreateObjectAction({
  objectType: objMemberEntity,
  apiName: "register-member-entity",
  displayName: "Register Member Entity",
  description: "Registers a new member entity in the AMA catalog and assigns a member number.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberNumber: reqStr(),
    legalName: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReviseRuleStatement = defineCreateObjectAction({
  objectType: objRuleStatement,
  apiName: "revise-rule-statement",
  displayName: "Revise Rule Statement",
  description: "Creates a new revision of an existing rule statement, incrementing the revision count and logging the change.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    statementCode: reqStr(),
    title: reqStr(),
    bodyText: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "verify-audit-entry",
  displayName: "Verify Audit Entry",
  description: "Cryptographically verifies the integrity of an audit ledger entry and marks it as verified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventTimestamp: reqTs(),
    actorId: reqStr(),
    actionType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
