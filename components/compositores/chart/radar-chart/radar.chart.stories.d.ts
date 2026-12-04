import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Metadaten für die {@link RadarChart}-Komponente (`radar-chart`).
 * Konfiguriert Titel, automatische Dokumentation und interaktive Steuerelemente.
 */
declare const meta: Meta;
export default meta;
/** Story-Typdefinition für die {@link RadarChart}-Geschichten. */
type Story = StoryObj;
/**
 * Standard-Story der {@link RadarChart}-Komponente mit sichtbaren Datenpunkten
 * und ausgefüllter Fläche.
 */
export declare const defaultStory: Story;
/**
 * Kontur-Variante ohne Flächenfüllung und ohne Datenpunkte.
 */
export declare const outlineOnly: Story;
