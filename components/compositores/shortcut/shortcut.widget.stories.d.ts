import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Konfiguration für das Shortcut-Widget {@link ShortcutWidget} (`<shortcut-widget>`).
 * Definiert die interaktiven Steuerelemente für Tastenkombination, Icon und Badge-Beschriftung.
 */
declare const meta: Meta;
export default meta;
/**
 * Hilfstyp für einzelne Storybook-Geschichten des {@link ShortcutWidget}.
 */
type Story = StoryObj;
/**
 * Standard-Story für ein {@link ShortcutWidget} mit Such-Icon, Text und Tastenkürzel-Badge.
 */
export declare const defaultStory: Story;
/**
 * Variante für eine Speicher-Aktion mit Tastenkombination `Ctrl+S`.
 */
export declare const saveShortcutStory: Story;
/**
 * Kompakte Variante ohne vorangestelltes Icon für die `Escape`-Taste.
 */
export declare const withoutIconStory: Story;
