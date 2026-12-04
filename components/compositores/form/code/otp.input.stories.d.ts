import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Metadaten für das Einmalcode-Eingabefeld `otp-input` ({@link OtpInput}).
 */
declare const meta: Meta;
export default meta;
type Story = StoryObj;
/**
 * Standard-Story für das alphanumerische sechsstellige Einmalcode-Eingabefeld.
 */
export declare const defaultStory: Story;
/**
 * Story für einen vierstelligen rein numerischen Bestätigungscode.
 */
export declare const numericCode: Story;
/**
 * Story im Fehlerzustand nach Eingabe eines ungültigen Codes.
 */
export declare const errorState: Story;
/**
 * Story im deaktivierten Zustand.
 */
export declare const disabled: Story;
