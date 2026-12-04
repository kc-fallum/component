import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Metadaten für das Checklisten-Widget `checklist-widget` ({@link ChecklistWidget}).
 */
declare const meta: Meta;
export default meta;
/** Story-Typdefinition für die {@link ChecklistWidget}-Geschichten. */
type Story = StoryObj;
/**
 * Standard-Story für das Checklisten-Widget mit teilweise erfüllten Passwort-Anforderungen.
 */
export declare const defaultStory: Story;
/**
 * Variante ohne Überschrift mit einer noch offenen Anforderung.
 */
export declare const withoutTitle: Story;
