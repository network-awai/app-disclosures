import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runFolderValidationCi {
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
    isEnforcedInCi: {
      displayName: 'IsEnforcedInCi';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    pattern: {
      displayName: 'Pattern';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleName: {
      displayName: 'RuleName';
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
    violationCount: {
      displayName: 'ViolationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Increments violationCount for any rule that fails during a CI run on check.yml.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnforcedInCi: ActionParam.PrimitiveType<'boolean'>;

    readonly pattern: ActionParam.PrimitiveType<'string'>;

    readonly ruleName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violationCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Increments violationCount for any rule that fails during a CI run on check.yml.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runFolderValidationCi.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runFolderValidationCi.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Increments violationCount for any rule that fails during a CI run on check.yml.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isEnforcedInCi
 * @param {ActionParam.PrimitiveType<"string">} pattern
 * @param {ActionParam.PrimitiveType<"string">} ruleName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [violationCount]
 */
export interface runFolderValidationCi extends ActionDefinition<runFolderValidationCi.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runFolderValidationCi';
    description: 'Increments violationCount for any rule that fails during a CI run on check.yml.';
    displayName: 'Run Folder Validation CI';
    modifiedEntities: {
      FolderValidationRule: {
        created: true;
        modified: false;
      };
    };
    parameters: runFolderValidationCi.ParamsDefinition;
    rid: 'ri.action.run-folder-validation-ci';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-folder-validation-ci';

    signatures: runFolderValidationCi.Signatures;
  };
  apiName: 'runFolderValidationCi';
  type: 'action';
  unsanitizedApiName: 'run-folder-validation-ci';
  osdkMetadata: typeof $osdkMetadata;
}

export const runFolderValidationCi: runFolderValidationCi = {
  apiName: 'runFolderValidationCi',
  type: 'action',
  unsanitizedApiName: 'run-folder-validation-ci',
  osdkMetadata: $osdkMetadata,
};
