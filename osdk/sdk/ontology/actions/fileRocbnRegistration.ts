import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileRocbnRegistration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    companyName: {
      displayName: 'CompanyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    paidCapital: {
      displayName: 'PaidCapital';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registrationId: {
      displayName: 'RegistrationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Files a new company registration with the Registrar of Companies Brunei Darussalam.
   */
  export interface Params {
    readonly companyName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly paidCapital: ActionParam.PrimitiveType<'double'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly registrationId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Files a new company registration with the Registrar of Companies Brunei Darussalam.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileRocbnRegistration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileRocbnRegistration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Files a new company registration with the Registrar of Companies Brunei Darussalam.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} companyName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"double">} paidCapital
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} registrationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileRocbnRegistration extends ActionDefinition<fileRocbnRegistration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileRocbnRegistration';
    description: 'Files a new company registration with the Registrar of Companies Brunei Darussalam.';
    displayName: 'File ROCBN Registration';
    modifiedEntities: {
      RocbnRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: fileRocbnRegistration.ParamsDefinition;
    rid: 'ri.action.file-rocbn-registration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-rocbn-registration';

    signatures: fileRocbnRegistration.Signatures;
  };
  apiName: 'fileRocbnRegistration';
  type: 'action';
  unsanitizedApiName: 'file-rocbn-registration';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileRocbnRegistration: fileRocbnRegistration = {
  apiName: 'fileRocbnRegistration',
  type: 'action',
  unsanitizedApiName: 'file-rocbn-registration',
  osdkMetadata: $osdkMetadata,
};
