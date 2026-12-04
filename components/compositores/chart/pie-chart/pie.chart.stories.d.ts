import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Metadaten für die {@link PieChart}-Komponente (`pie-chart`).
 * Konfiguriert Titel, automatische Dokumentation und interaktive Steuerelemente.
 */
declare const meta: Meta;
export default meta;
/** Story-Typdefinition für die {@link PieChart}-Geschichten. */
type Story = StoryObj;
/**
 * Standard-Story der {@link PieChart}-Komponente als Ringdiagramm mit zentriertem Text.
 */
export declare const defaultStory: Story;
/**
 * Klassisches ausgefülltes Kreisdiagramm ohne inneren Ausschnitt.
 */
export declare const solidPie: Story;
/**
 * Ringdiagramm ohne Mitteltext mit angepasstem Ausschnitt.
 */
export declare const donut: Story;
