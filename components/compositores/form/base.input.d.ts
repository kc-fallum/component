import { LitElement } from 'lit';
/**
 * Abstrakte Basisklasse für alle Eingabekomponenten im Fallum-Designsystem.
 * Bindet das gemeinsam genutzte Icon-Stylesheet ({@link iconStyles}) über `adoptedStyleSheets` ein
 * und stellt gemeinsame Formular-Properties wie Beschriftung, Platzhalter, Wert, Pflichtfeld-
 * und Deaktivierungsstatus bereit.
 *
 * @property label Barrierefreie Beschriftung des Eingabeelements (z. B. für `aria-label` und Screenreader).
 * @property placeholder Platzhaltertext, der angezeigt wird, solange noch kein Wert eingegeben wurde.
 * @property className Zusätzliche CSS-Klassen zur individuellen Gestaltung durch den Aufrufer.
 * @property value Aktueller Wert der Eingabekomponente als Zeichenkette oder Zahl.
 * @property required Kennzeichnet das Eingabeelement als Pflichtfeld (wird als HTML-Attribut reflektiert).
 * @property disabled Deaktiviert Benutzerinteraktionen mit dem Eingabeelement (wird als HTML-Attribut reflektiert).
 */
export declare abstract class BaseInput extends LitElement {
    static styles: import('lit').CSSResult[];
    label: string;
    placeholder: string;
    className: string;
    value: string | number;
    required: boolean;
    disabled: boolean;
}
