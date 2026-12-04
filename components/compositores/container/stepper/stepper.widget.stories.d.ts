import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Metadaten für das Stepper-Widget `stepper-widget` ({@link StepperWidget}).
 */
declare const meta: Meta;
export default meta;
/** Story-Typdefinition für die {@link StepperWidget}-Geschichten. */
type Story = StoryObj;
/**
 * Standard-Story für das Stepper-Widget mit Schrittweite `1` und begrenztem Wertebereich.
 */
export declare const defaultStory: Story;
/**
 * Variante für Geldbeträge mit feiner Schrittweite (`0.5`) ohne Obergrenze.
 */
export declare const currencySteps: Story;
