import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateAppIdentifier {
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
    isValidPackageName: {
      displayName: 'IsValidPackageName';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    packageName: {
      displayName: 'PackageName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    releaseId: {
      displayName: 'ReleaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tauriIdentifier: {
      displayName: 'TauriIdentifier';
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
   * Runs check-folders.mjs rules against an app identifier and sets isValidPackageName.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isValidPackageName?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly packageName: ActionParam.PrimitiveType<'string'>;

    readonly releaseId: ActionParam.PrimitiveType<'string'>;

    readonly tauriIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs check-folders.mjs rules against an app identifier and sets isValidPackageName.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateAppIdentifier.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateAppIdentifier.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs check-folders.mjs rules against an app identifier and sets isValidPackageName.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isValidPackageName]
 * @param {ActionParam.PrimitiveType<"string">} packageName
 * @param {ActionParam.PrimitiveType<"string">} releaseId
 * @param {ActionParam.PrimitiveType<"string">} tauriIdentifier
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateAppIdentifier extends ActionDefinition<validateAppIdentifier.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateAppIdentifier';
    description: 'Runs check-folders.mjs rules against an app identifier and sets isValidPackageName.';
    displayName: 'Validate App Identifier';
    modifiedEntities: {
      AppIdentifier: {
        created: true;
        modified: false;
      };
    };
    parameters: validateAppIdentifier.ParamsDefinition;
    rid: 'ri.action.validate-app-identifier';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-app-identifier';

    signatures: validateAppIdentifier.Signatures;
  };
  apiName: 'validateAppIdentifier';
  type: 'action';
  unsanitizedApiName: 'validate-app-identifier';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateAppIdentifier: validateAppIdentifier = {
  apiName: 'validateAppIdentifier',
  type: 'action',
  unsanitizedApiName: 'validate-app-identifier',
  osdkMetadata: $osdkMetadata,
};
