import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateConsentDialogLink {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
      nullable: false;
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
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resolvedUrl: {
      displayName: 'ResolvedUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runtimeProfile: {
      displayName: 'RuntimeProfile';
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
   * Verifies that a foreign-info-url resolves and sets isActive to true.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operationId: ActionParam.PrimitiveType<'string'>;

    readonly resolvedUrl: ActionParam.PrimitiveType<'string'>;

    readonly runtimeProfile: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verifies that a foreign-info-url resolves and sets isActive to true.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateConsentDialogLink.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateConsentDialogLink.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verifies that a foreign-info-url resolves and sets isActive to true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} operationId
 * @param {ActionParam.PrimitiveType<"string">} resolvedUrl
 * @param {ActionParam.PrimitiveType<"string">} runtimeProfile
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateConsentDialogLink extends ActionDefinition<activateConsentDialogLink.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateConsentDialogLink';
    description: 'Verifies that a foreign-info-url resolves and sets isActive to true.';
    displayName: 'Activate Consent Dialog Link';
    modifiedEntities: {
      ConsentDialogLink: {
        created: true;
        modified: false;
      };
    };
    parameters: activateConsentDialogLink.ParamsDefinition;
    rid: 'ri.action.activate-consent-dialog-link';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-consent-dialog-link';

    signatures: activateConsentDialogLink.Signatures;
  };
  apiName: 'activateConsentDialogLink';
  type: 'action';
  unsanitizedApiName: 'activate-consent-dialog-link';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateConsentDialogLink: activateConsentDialogLink = {
  apiName: 'activateConsentDialogLink',
  type: 'action',
  unsanitizedApiName: 'activate-consent-dialog-link',
  osdkMetadata: $osdkMetadata,
};
