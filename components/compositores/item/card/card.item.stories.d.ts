import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Konfiguration für die Kartenkomponente {@link CardWidget} (`<card-item>`).
 * Stellt Steuerelemente für Titel, Beschreibung, Größe, Variante, CSS-Klasse und Bild bereit.
 */
declare const meta: Meta;
export default meta;
/**
 * Hilfstyp für einzelne Storybook-Geschichten des {@link CardWidget}.
 */
type Story = StoryObj;
/**
 * Standard-Story für eine primäre Karte ({@link CardWidget}) mit Kopfzeile, Inhalt und Fußzeile.
 */
export declare const defaultStory: Story;
/**
 * Zurückhaltende Ghost-Variante des {@link CardWidget}.
 */
export declare const ghostStory: Story;
/**
 * Große Kartenvariante mit Titelbild oberhalb der Kopfzeile.
 */
export declare const withImageStory: Story;
/**
 * Kompakte kleine Kartenvariante des {@link CardWidget}.
 */
export declare const smallStory: Story;
