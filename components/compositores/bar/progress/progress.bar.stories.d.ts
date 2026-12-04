import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Metadaten für die {@link ProgressWidget}-Komponente (`progress-bar`).
 * Konfiguriert Titel, automatische Dokumentation und steuerbare Eigenschaften.
 */
declare const meta: Meta;
export default meta;
/** Story-Typdefinition für die {@link ProgressWidget}-Geschichten. */
type Story = StoryObj;
/**
 * Standard-Story der {@link ProgressWidget}-Komponente mit durchgehendem Fortschrittsbalken.
 */
export declare const defaultStory: Story;
/**
 * Segmentierte Darstellung zur Visualisierung diskreter Stufen (z. B. Passwortstärke).
 */
export declare const segmented: Story;
/**
 * Vollständig abgeschlossener Fortschritt bei 100 %.
 */
export declare const completed: Story;
