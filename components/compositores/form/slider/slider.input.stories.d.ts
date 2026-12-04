import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Konfiguration für die Komponente `slider-input` ({@link SliderInput}).
 */
declare const meta: Meta;
export default meta;
type Story = StoryObj;
/**
 * Standard-Story des Schiebereglers mit vollständig konfigurierbaren Grenzwerten, Schrittweite und Ausrichtung.
 */
export declare const defaultStory: Story;
/**
 * Beispiel eines einfachen Prozent-Schiebereglers von 0 bis 100 in 5er-Schritten.
 */
export declare const percentageSlider: Story;
/**
 * Beispiel eines Bereichs-Schiebereglers (`variant="range"`) mit unterem und oberem Griff.
 */
export declare const rangeSlider: Story;
/**
 * Story eines deaktivierten Schiebereglers.
 */
export declare const disabled: Story;
