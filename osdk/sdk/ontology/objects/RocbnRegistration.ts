import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarketEntryApplication } from './MarketEntryApplication.js';
import type { ProcurementRecord } from './ProcurementRecord.js';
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

export namespace RocbnRegistration {
  export type PropertyKeys =
    | 'companyName'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'paidCapital'
    | 'registrationDate'
    | 'registrationId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly applications: $SingleLinkAccessor<MarketEntryApplication>;
    readonly procurements: ProcurementRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompanyName'
     */
    readonly companyName: $PropType['string'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PaidCapital'
     */
    readonly paidCapital: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationDate'
     */
    readonly registrationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationId'
     */
    readonly registrationId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<RocbnRegistration, RocbnRegistration.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RocbnRegistration.Props = keyof RocbnRegistration.Props,
  > = $Osdk.Instance<RocbnRegistration, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RocbnRegistration.Props = keyof RocbnRegistration.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RocbnRegistration extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RocbnRegistration';
  primaryKeyApiName: 'registrationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RocbnRegistration.ObjectSet;
    props: RocbnRegistration.Props;
    linksType: RocbnRegistration.Links;
    strictProps: RocbnRegistration.StrictProps;
    requiredProps: 'registrationId';
    apiName: 'RocbnRegistration';
    description: 'A registration record filed with the Registrar of Companies Brunei Darussalam (ROCBN).';
    displayName: 'ROCBN Company Registration';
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
      applications: $ObjectMetadata.Link<MarketEntryApplication, false>;
      procurements: $ObjectMetadata.Link<ProcurementRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'registrationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompanyName'
       */
      companyName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PaidCapital'
       */
      paidCapital: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationDate'
       */
      registrationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationId'
       */
      registrationId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.RocbnRegistration';
    status: 'ACTIVE';
    titleProperty: 'registrationId';
    type: 'object';
    visibility: undefined;
  };
}

export const RocbnRegistration = {
  type: 'object',
  apiName: 'RocbnRegistration',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'registrationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RocbnRegistration',
  },
} satisfies RocbnRegistration & { internalDoNotUseMetadata: { rid: string } } as RocbnRegistration;
