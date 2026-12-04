import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Metadaten für die {@link AreaChart}-Komponente (`area-chart`).
 * Konfiguriert Titel, automatische Dokumentation und steuerbare Eigenschaften.
 */
declare const meta: Meta;
export default meta;
/** Story-Typdefinition für die {@link AreaChart}-Geschichten. */
type Story = StoryObj;
/**
 * Standard-Story der {@link AreaChart}-Komponente mit geglätteter Kurve.
 */
export declare const defaultStory: Story;
/**
 * Gestapelte Darstellung mehrerer Datenreihen.
 */
export declare const stacked: Story;
/**
 * Gestufter Linienverlauf zwischen den einzelnen Messpunkten.
 */
export declare const stepped: Story;
