import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitIntakeForm {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completionPercent: {
      displayName: 'CompletionPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crisisFlag: {
      displayName: 'CrisisFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    formId: {
      displayName: 'FormId';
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
    screeningScore: {
      displayName: 'ScreeningScore';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Finalizes and submits the intake form, computing the screening score and flagging crisis indicators.
   */
  export interface Params {
    readonly completionPercent: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crisisFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly formId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly screeningScore: ActionParam.PrimitiveType<'integer'>;

    readonly sessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes and submits the intake form, computing the screening score and flagging crisis indicators.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitIntakeForm.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitIntakeForm.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes and submits the intake form, computing the screening score and flagging crisis indicators.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} completionPercent
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [crisisFlag]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} formId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} screeningScore
 * @param {ActionParam.PrimitiveType<"string">} [sessionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitIntakeForm extends ActionDefinition<submitIntakeForm.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitIntakeForm';
    description: 'Finalizes and submits the intake form, computing the screening score and flagging crisis indicators.';
    displayName: 'Submit Intake Form';
    modifiedEntities: {
      IntakeForm: {
        created: true;
        modified: false;
      };
    };
    parameters: submitIntakeForm.ParamsDefinition;
    rid: 'ri.action.submit-intake-form';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-intake-form';

    signatures: submitIntakeForm.Signatures;
  };
  apiName: 'submitIntakeForm';
  type: 'action';
  unsanitizedApiName: 'submit-intake-form';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitIntakeForm: submitIntakeForm = {
  apiName: 'submitIntakeForm',
  type: 'action',
  unsanitizedApiName: 'submit-intake-form',
  osdkMetadata: $osdkMetadata,
};
