import { LitElement } from 'lit';
/**
 * Abstrakte Basisklasse für alle Lit-Widget-Komponenten dieser Bibliothek.
 * Bindet das gemeinsam genutzte Icon-Stylesheet ({@link iconStyles}) über `adoptedStyleSheets`
 * in den Shadow DOM jeder abgeleiteten Komponente ein; Design-Variablen aus `variables.css`
 * werden automatisch über CSS-Vererbung vom Dokument übernommen.
 */
export declare abstract class BaseWidget extends LitElement {
    static styles: import('lit').CSSResult[];
}
