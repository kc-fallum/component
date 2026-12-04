import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Konfiguration für die Komponente `text-input` ({@link TextInput}).
 */
declare const meta: Meta;
export default meta;
type Story = StoryObj;
/**
 * Standard-Story des Texteingabefelds mit anpassbarem Platzhalter, Variante, Stil und Validierungstyp.
 */
export declare const defaultStory: Story;
/**
 * Beispiel für ein Passwort-Eingabefeld mit Sichtbarkeits-Umschalter und Validierungsregeln.
 */
export declare const passwordInput: Story;
/**
 * Beispiel für ein E-Mail-Eingabefeld mit Briefumschlag-Icon und E-Mail-Prüfung.
 */
export declare const emailInput: Story;
/**
 * Beispiel für ein Zahlenfeld mit definierter Schrittweite (`0.5`).
 */
export declare const numberInput: Story;
/**
 * Beispiel für ein deaktiviertes Texteingabefeld.
 */
export declare const disabled: Story;
/**
 * Beispiel einer Formular-Kombination aus mehreren Textfeldern und einem Absende-Button.
 */
export declare const formCombination: Story;
