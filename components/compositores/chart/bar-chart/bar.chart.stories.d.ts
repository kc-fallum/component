import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Metadaten für die {@link BarChart}-Komponente (`bar-chart`).
 * Konfiguriert Titel, automatische Dokumentation und interaktive Steuerelemente.
 */
declare const meta: Meta;
export default meta;
/** Story-Typdefinition für die {@link BarChart}-Geschichten. */
type Story = StoryObj;
/**
 * Standard-Story der {@link BarChart}-Komponente mit vertikalen Balken und Durchschnittslinie.
 */
export declare const defaultStory: Story;
/**
 * Horizontale Darstellung der Balken.
 */
export declare const horizontal: Story;
/**
 * Gestapelte Darstellung mehrerer Datensätze.
 */
export declare const stacked: Story;
