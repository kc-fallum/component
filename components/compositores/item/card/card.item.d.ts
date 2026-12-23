import { BaseWidget } from '../../base.widget';
/**
 * Erlaubte Größenvarianten für das {@link CardWidget}.
 */
export type CardSize = "big" | "small" | "default";
/**
 * Erlaubte optische Darstellungsvarianten für das {@link CardWidget}.
 */
type Variant = "ghost" | "primary";
/**
 * Wiederverwendbare Kartenkomponente (`<card-item>`) auf Basis von {@link BaseWidget}.
 * Strukturiert Inhalte in optionalen Titelbild-Bereich, Kopfzeile, Hauptinhalt und Fußzeile.
 *
 * Unterstützte Slots:
 * - `cover`: Ersetzt das Standard-Titelbild (`image`).
 * - `image-overlay`: Überlagerung über dem Titelbild.
 * - `header`: Ersetzt die Standard-Kopfzeile aus Titel, Beschreibung, `badge` und `action`.
 * - `badge`: Symbol oder Kennzeichnung links neben dem Kartentitel.
 * - `description`: Ersetzt die Standard-Kurzbeschreibung (`description`) unterhalb des Titels.
 * - `action`: Schaltflächen oder Zusatzinformationen rechts in der Kopfzeile.
 * - `content`: Hauptinhalt der Karte.
 * - `footer`: Optionaler Fußbereich unterhalb des Inhalts.
 *
 * @property title Überschrift der Karte im Kopfbereich.
 * @property description Optionale Kurzbeschreibung unterhalb des Kartentitels.
 * @property size Optionale Größenvariante der Karte gemäß {@link CardSize}.
 * @property className Zusätzliche CSS-Klassen für den inneren Karten-Container.
 * @property variant Optische Darstellungsvariante der Karte (`"primary"` oder `"ghost"`).
 * @property image Optionale Bild-URL für das Titelbild oberhalb der Kopfzeile.
 * @property headingLevel Semantische Überschriften-Ebene (`2`, `3` oder `4`, Standard: `2`) für den Kartentitel.
 */
export declare class CardWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    title: string;
    description: string;
    size?: CardSize;
    className: string;
    variant: Variant;
    image?: string;
    headingLevel: 2 | 3 | 4;
    /**
     * Rendert den Karten-Container samt optionalem Titelbild, Kopfzeile, Inhaltsbereich und Fußzeile.
     *
     * @returns Das Lit-HTML-Template der Karte.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Rendert den Kartentitel in der konfigurierten Überschriften-Ebene (`<h2>`, `<h3>` oder `<h4>`).
     *
     * @returns Das HTML-Template der Überschrift.
     */
    private renderTitle;
}
declare global {
    interface HTMLElementTagNameMap {
        "card-item": CardWidget;
    }
}
export {};
