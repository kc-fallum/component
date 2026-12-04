import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Konfiguration für die Komponente `selection-input` ({@link SelectWidget}).
 */
declare const meta: Meta;
export default meta;
type Story = StoryObj;
/**
 * Standard-Story des Auswahlfelds mit konfigurierbarem Modus, Suchfeld und Platzhalter.
 */
export declare const defaultStory: Story;
/**
 * Beispiel für eine Einzelauswahl ohne Suchleiste mit vorausgewählter Status-Option.
 */
export declare const singleSelectWithoutSearch: Story;
/**
 * Beispiel für eine Mehrfachauswahl mit Suchleiste und mehreren vorausgewählten Spielern.
 */
export declare const multiSelectWithSearch: Story;
