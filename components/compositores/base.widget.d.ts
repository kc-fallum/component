import { LitElement } from 'lit';
/**
 * Abstrakte Basisklasse für alle Lit-Widget-Komponenten dieser Bibliothek.
 * Bindet die globalen Design-Variablen und Icon-Styles automatisch in den
 * Shadow DOM jeder abgeleiteten Komponente ein.
 */
export declare abstract class BaseWidget extends LitElement {
    static styles: import('lit').CSSResult[];
}
