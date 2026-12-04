import { BaseWidget } from '../../compositores/base.widget';
/**
 * Fehlerseiten-Widget (`error-widget`) auf Basis von {@link BaseWidget}.
 *
 * Zeigt eine zentrierte Fehlermeldung mit Warnsymbol, Titel und Beschreibungstext an,
 * wenn eine Seite nicht existiert, ein Inhalt nicht geladen werden konnte oder Berechtigungen
 * fehlen. Über den aus {@link routerContext} bezogenen {@link IRouter} bietet es Schaltflächen
 * zur Rückkehr zur vorherigen Seite sowie zur Startseite.
 *
 * @property title Überschrift der Fehlermeldung.
 * @property description Ausführliche Fehlerbeschreibung; ein führendes `"Error:"`-Präfix wird bei der Anzeige entfernt.
 */
export declare class ErrorWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    title: string;
    description: string;
    private router;
    /**
     * Rendert die Fehlerkarte mit Warnsymbol, Titel, bereinigtem Beschreibungstext sowie
     * Navigations-Schaltflächen für „Zurück“ und „Startseite“.
     *
     * @returns Das gerenderte Lit-HTML-Template der Fehlerseite.
     */
    render(): import('lit-html').TemplateResult<1>;
}
