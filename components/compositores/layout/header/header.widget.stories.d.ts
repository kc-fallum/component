import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Konfiguration für das Header-Widget {@link HeaderWidget} (`<header-widget>`).
 * Definiert die interaktiven Steuerelemente für Fixierung und volle Breite im Kopfbereich.
 */
declare const meta: Meta;
export default meta;
/**
 * Hilfstyp für einzelne Storybook-Geschichten des {@link HeaderWidget}.
 */
type Story = StoryObj;
/**
 * Standard-Story für ein zentriertes {@link HeaderWidget} mit Logo, Navigation und Aktion.
 */
export declare const defaultStory: Story;
/**
 * Variante des {@link HeaderWidget} über die gesamte verfügbare Breite.
 */
export declare const fullWidthStory: Story;
/**
 * Am oberen Bildschirmrand fixierte Variante des {@link HeaderWidget}.
 */
export declare const fixedStory: Story;
