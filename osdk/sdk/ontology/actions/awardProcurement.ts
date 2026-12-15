import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace awardProcurement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    awardDate: {
      displayName: 'AwardDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    estimatedValue: {
      displayName: 'EstimatedValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isAwarded: {
      displayName: 'IsAwarded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    procurementId: {
      displayName: 'ProcurementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationId: {
      displayName: 'RegistrationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tenderTitle: {
      displayName: 'TenderTitle';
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
   * Records the contract award decision for an e-procurement exercise.
   */
  export interface Params {
    readonly awardDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedValue: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAwarded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly procurementId: ActionParam.PrimitiveType<'string'>;

    readonly registrationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tenderTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the contract award decision for an e-procurement exercise.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: awardProcurement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<awardProcurement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the contract award decision for an e-procurement exercise.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} awardDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} estimatedValue
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAwarded]
 * @param {ActionParam.PrimitiveType<"string">} procurementId
 * @param {ActionParam.PrimitiveType<"string">} [registrationId]
 * @param {ActionParam.PrimitiveType<"string">} tenderTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface awardProcurement extends ActionDefinition<awardProcurement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'awardProcurement';
    description: 'Records the contract award decision for an e-procurement exercise.';
    displayName: 'Award Procurement';
    modifiedEntities: {
      ProcurementRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: awardProcurement.ParamsDefinition;
    rid: 'ri.action.award-procurement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'award-procurement';

    signatures: awardProcurement.Signatures;
  };
  apiName: 'awardProcurement';
  type: 'action';
  unsanitizedApiName: 'award-procurement';
  osdkMetadata: typeof $osdkMetadata;
}

export const awardProcurement: awardProcurement = {
  apiName: 'awardProcurement',
  type: 'action',
  unsanitizedApiName: 'award-procurement',
  osdkMetadata: $osdkMetadata,
};
