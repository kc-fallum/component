import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Metadaten für die {@link LineChart}-Komponente (`line-chart`).
 * Konfiguriert Titel, automatische Dokumentation und interaktive Steuerelemente.
 */
declare const meta: Meta;
export default meta;
/** Story-Typdefinition für die {@link LineChart}-Geschichten. */
type Story = StoryObj;
/**
 * Standard-Story der {@link LineChart}-Komponente mit geglätteter Linie und Durchschnittslinie.
 */
export declare const defaultStory: Story;
/**
 * Liniendiagramm mit zweiter Y-Achse auf der rechten Seite.
 */
export declare const secondaryAxis: Story;
/**
 * Gestufter Linienverlauf ohne Datenpunkte.
 */
export declare const stepped: Story;
