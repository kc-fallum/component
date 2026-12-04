import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Metadaten für die {@link ActionBar}-Komponente (`action-bar`).
 * Konfiguriert Titel, automatische Dokumentation und interaktive Steuerelemente.
 */
declare const meta: Meta;
export default meta;
/** Story-Typdefinition für die {@link ActionBar}-Geschichten. */
type Story = StoryObj;
/**
 * Standard-Story der {@link ActionBar} im Einzelauswahl-Modus mit Filter-Badges und Aktions-Button.
 */
export declare const defaultStory: Story;
/**
 * Variante im Mehrfachauswahl-Modus, bei der mehrere Badges gleichzeitig aktiv sein können.
 */
export declare const multipleSelection: Story;
