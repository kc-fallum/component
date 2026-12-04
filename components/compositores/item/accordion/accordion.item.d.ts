import { LitElement } from 'lit';
/**
 * Aufklappbares Akkordeon-Element (`<accordion-item>`), das eine Kopfzeile auf Basis von
 * {@link ListComponent} mit einem optional ausklappbaren Inhaltsbereich kombiniert.
 *
 * Unterstützte Slots:
 * - `header`: Ersetzt die standardmäßige Kopfzeile vollständig.
 * - `badge`: Element links vor dem Titel in der Kopfzeile.
 * - `action`: Zusatzinhalt rechts in der Kopfzeile vor der Umschalt-Schaltfläche.
 * - `content`: Inhalt, der sichtbar wird, sobald {@link isOpen} auf `true` steht.
 *
 * @property disabled Deaktiviert das Auf- und Zuklappen des Akkordeons, wenn `true`.
 * @property isOpen Gibt an, ob der Inhaltsbereich aktuell aufgeklappt ist (HTML-Attribut `is-open`).
 * @property className Optionale zusätzliche CSS-Klassen für die Komponente.
 * @property name Anzeigetitel in der Kopfzeile des Akkordeons.
 * @property description Optionale kurze Beschreibung, die rechts neben dem Titel im Aktionsbereich angezeigt wird.
 */
export declare class AccordionItem extends LitElement {
    static styles: import('lit').CSSResult[];
    disabled: boolean;
    isOpen: boolean;
    className: string;
    name: string;
    description: string;
    /**
     * Rendert die Kopfzeile mit Titel, Beschreibung, Slots und Umschalt-Schaltfläche
     * sowie bei geöffnetem Zustand den `content`-Slot.
     *
     * @returns Das Lit-HTML-Template des Akkordeon-Elements.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Schaltet den geöffneten Zustand ({@link isOpen}) um und sendet das benutzerdefinierte
     * Ereignis `"toggle"` mit `{ isOpen }` als Nutzdaten. Bei aktivem {@link disabled} passiert nichts.
     */
    private toggle;
}
declare global {
    interface HTMLElementTagNameMap {
        "accordion-item": AccordionItem;
    }
}
