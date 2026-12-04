import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Konfiguration für die Listenkomponente {@link ListComponent} (`<list-item>`).
 * Definiert die Steuerelemente für Titel, Beschreibung und Darstellungsvariante ({@link ListItemVariant}).
 */
declare const meta: Meta;
export default meta;
/**
 * Hilfstyp für einzelne Storybook-Geschichten der {@link ListComponent}.
 */
type Story = StoryObj;
/**
 * Standard-Story für einen klassischen Listeneintrag ({@link ListComponent}) in der Variante `"list"`.
 */
export declare const defaultStory: Story;
/**
 * Einstellungszeile in der Variante `"stack"`, bei der das Steuerelement unterhalb von Titel und Beschreibung steht.
 */
export declare const stackStory: Story;
/**
 * Einstellungszeile in der Variante `"inline"`, bei der das Steuerelement rechts neben Titel und Beschreibung steht.
 */
export declare const inlineStory: Story;
