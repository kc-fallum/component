import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Konfiguration für die Komponente `toggle-input` ({@link ToggleInput}).
 */
declare const meta: Meta;
export default meta;
type Story = StoryObj;
/**
 * Standard-Story des Toggle-Elements mit umschaltbarem Zustand und auswählbarer Darstellungsvariante.
 */
export declare const defaultStory: Story;
/**
 * Beispiel einer aktivierten Checkbox.
 */
export declare const checkedState: Story;
/**
 * Beispiel der Schalter-Variante (`variant="switch"`) im aktivierten Zustand.
 */
export declare const switchVariant: Story;
/**
 * Beispiel eines deaktivierten Schalters.
 */
export declare const disabled: Story;
