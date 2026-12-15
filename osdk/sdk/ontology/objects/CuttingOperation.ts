import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CarpentryJob } from './CarpentryJob.js';
import type { CarpentryAdvisor } from './CarpentryAdvisor.js';
import type { CarpentryGovernor } from './CarpentryGovernor.js';
import type { SafetyIncident } from './SafetyIncident.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CuttingOperation {
  export type PropertyKeys =
    | 'advisorId'
    | 'approvalStatus'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorId'
    | 'jobId'
    | 'operationId'
    | 'proposedMaterialId'
    | 'proposedQuantity'
    | 'requiresHeightWork'
    | 'toolType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentJob: $SingleLinkAccessor<CarpentryJob>;
    readonly relatedIncidents: SafetyIncident.ObjectSet;
    readonly sourceAdvisor: $SingleLinkAccessor<CarpentryAdvisor>;
    readonly sourceGovernor: $SingleLinkAccessor<CarpentryGovernor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdvisorId'
     */
    readonly advisorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ApprovalStatus'
     */
    readonly approvalStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorId'
     */
    readonly governorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JobId'
     */
    readonly jobId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProposedMaterialId'
     */
    readonly proposedMaterialId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposedQuantity'
     */
    readonly proposedQuantity: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresHeightWork'
     */
    readonly requiresHeightWork: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ToolType'
     */
    readonly toolType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CuttingOperation, CuttingOperation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CuttingOperation.Props = keyof CuttingOperation.Props,
  > = $Osdk.Instance<CuttingOperation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CuttingOperation.Props = keyof CuttingOperation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CuttingOperation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CuttingOperation';
  primaryKeyApiName: 'operationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CuttingOperation.ObjectSet;
    props: CuttingOperation.Props;
    linksType: CuttingOperation.Links;
    strictProps: CuttingOperation.StrictProps;
    requiredProps: 'operationId';
    apiName: 'CuttingOperation';
    description: 'A proposed or approved cutting task linking a job to specific material and tooling.';
    displayName: 'Cutting Operation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      parentJob: $ObjectMetadata.Link<CarpentryJob, false>;
      relatedIncidents: $ObjectMetadata.Link<SafetyIncident, true>;
      sourceAdvisor: $ObjectMetadata.Link<CarpentryAdvisor, false>;
      sourceGovernor: $ObjectMetadata.Link<CarpentryGovernor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'operationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdvisorId'
       */
      advisorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ApprovalStatus'
       */
      approvalStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorId'
       */
      governorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JobId'
       */
      jobId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposedMaterialId'
       */
      proposedMaterialId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposedQuantity'
       */
      proposedQuantity: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresHeightWork'
       */
      requiresHeightWork: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ToolType'
       */
      toolType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CuttingOperation';
    status: 'ACTIVE';
    titleProperty: 'operationId';
    type: 'object';
    visibility: undefined;
  };
}

export const CuttingOperation = {
  type: 'object',
  apiName: 'CuttingOperation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'operationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CuttingOperation',
  },
} satisfies CuttingOperation & { internalDoNotUseMetadata: { rid: string } } as CuttingOperation;
