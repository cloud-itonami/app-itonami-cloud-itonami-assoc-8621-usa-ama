export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-8621-usa-ama" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-86-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.amamedicalpracticerulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc8621UsaAm" as const;
export const ONTOLOGY_DISPLAY_NAME = "AMA Medical Practice Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for cataloging, governing, and auditing industry rule/policy statements issued by the American Medical Association under ISIC 8621 (general medical practice activities)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ama-medical-practice-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RuleStatement": "entityId",
  "ComplianceObligation": "entityId",
  "MemberEntity": "entityId",
  "AuditLedgerEntry": "entityId",
  "IsicTaxonomyNode": "entityId",
  "PolicyStatement": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "promulgate-rule-statement": {
    "objectType": "RuleStatement",
    "primaryKey": "entityId"
  },
  "fulfill-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "register-member-entity": {
    "objectType": "MemberEntity",
    "primaryKey": "entityId"
  },
  "revise-rule-statement": {
    "objectType": "RuleStatement",
    "primaryKey": "entityId"
  },
  "verify-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
