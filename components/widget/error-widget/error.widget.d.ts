import { BaseWidget } from '../../compositores/base.widget';
/**
 * Widget (`error-widget`) auf Basis von {@link BaseWidget} für Fehler- und Leerzustände.
 *
 * Zeigt Icon, Titel, Beschreibungstext und einen Aktionsbereich mit `slot="actions"`
 * inklusive Standard-Buttons („Zurück“ und „Startseite“) als Slot-Fallback.
 *
 * @property icon Optionales FontAwesome-Icon (Standard: `"fa-triangle-exclamation"`).
 * @property title Überschrift der Anzeige.
 * @property description Beschreibungstext; ein führendes `"Error:"`-Präfix wird entfernt.
 */
export declare class ErrorWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    icon: string;
    title: string;
    description: string;
    private router;
    /**
     * Rendert das Widget mit Icon, Titel, bereinigter Beschreibung und Aktions-Slot.
     *
     * @returns Das gerenderte Lit-HTML-Template.
     */
    render(): import('lit-html').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        "error-widget": ErrorWidget;
    }
}
