import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerDataTransferRegime {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    article17Paragraph2Measures: {
      displayName: 'Article17Paragraph2Measures';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    countryCode: {
      displayName: 'CountryCode';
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
    regimeName: {
      displayName: 'RegimeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresConsent: {
      displayName: 'RequiresConsent';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Creates or updates a country-level data-protection regime record with article 17 paragraph 2 measures.
   */
  export interface Params {
    readonly article17Paragraph2Measures?: ActionParam.PrimitiveType<'string'> | null;

    readonly countryCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly regimeName: ActionParam.PrimitiveType<'string'>;

    readonly requiresConsent: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a country-level data-protection regime record with article 17 paragraph 2 measures.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerDataTransferRegime.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerDataTransferRegime.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a country-level data-protection regime record with article 17 paragraph 2 measures.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [article17Paragraph2Measures]
 * @param {ActionParam.PrimitiveType<"string">} countryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} regimeName
 * @param {ActionParam.PrimitiveType<"boolean">} requiresConsent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerDataTransferRegime extends ActionDefinition<registerDataTransferRegime.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerDataTransferRegime';
    description: 'Creates or updates a country-level data-protection regime record with article 17 paragraph 2 measures.';
    displayName: 'Register Data Transfer Regime';
    modifiedEntities: {
      DataTransferRegime: {
        created: true;
        modified: false;
      };
    };
    parameters: registerDataTransferRegime.ParamsDefinition;
    rid: 'ri.action.register-data-transfer-regime';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-data-transfer-regime';

    signatures: registerDataTransferRegime.Signatures;
  };
  apiName: 'registerDataTransferRegime';
  type: 'action';
  unsanitizedApiName: 'register-data-transfer-regime';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerDataTransferRegime: registerDataTransferRegime = {
  apiName: 'registerDataTransferRegime',
  type: 'action',
  unsanitizedApiName: 'register-data-transfer-regime',
  osdkMetadata: $osdkMetadata,
};
