import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Konfiguration für die Tabellenkomponente {@link TableWidget} (`<table-widget>`).
 * Stellt Steuerelemente für Variante, Optionen, Container-Klasse, Zeilen, Spalten und optionale Render-Hooks bereit.
 */
declare const meta: Meta;
export default meta;
/**
 * Hilfstyp für einzelne Storybook-Geschichten des {@link TableWidget}.
 */
type Story = StoryObj;
/**
 * Standard-Story für ein sortierbares {@link TableWidget} in der Variante `"lines"`.
 */
export declare const defaultStory: Story;
/**
 * Gitter-Variante (`"grid"`) des {@link TableWidget} mit sichtbaren Zellenrahmen.
 */
export declare const gridStory: Story;
/**
 * Karten-Variante (`"card"`) des {@link TableWidget} für hervorgehobene Tabellenzeilen.
 */
export declare const cardStory: Story;
/**
 * Variante des {@link TableWidget} mit fixierter Kopfzeile (`sticky: true`).
 */
export declare const stickyHeaderStory: Story;
