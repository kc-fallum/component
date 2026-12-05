import { BaseWidget } from '../../base.widget';
/**
 * Benachrichtigungs-Widget (`<notification-widget>`) auf Basis von {@link BaseWidget}
 * zur Anzeige von System- und Benutzerbenachrichtigungen (Toasts).
 *
 * Hört auf das globale Fenster-Ereignis `"show-notification"` (z. B. ausgelöst über
 * {@link NotificationHandler}) mit Nutzdaten vom Typ {@link NotificationDetail},
 * stellt je nach {@link MessageType} das passende Icon sowie Farbschema dar und
 * blendet Meldungen nach Ablauf der Anzeigedauer oder per Klick automatisch aus.
 */
export declare class NotificationComponent extends BaseWidget {
    static styles: import('lit').CSSResult[];
    /** Liste aller aktuell angezeigten bzw. im Ausblenden befindlichen Benachrichtigungen. */
    private notifications;
    /** Fortlaufender Zähler zur Vergabe eindeutiger IDs für neue Benachrichtigungen. */
    private notificationCounter;
    /**
     * Registriert den globalen Listener für `"show-notification"` auf `window`,
     * sobald die Komponente in das DOM eingehängt wird.
     */
    connectedCallback(): void;
    /**
     * Entfernt den globalen Listener für `"show-notification"` wieder von `window`,
     * sobald die Komponente aus dem DOM entfernt wird.
     */
    disconnectedCallback(): void;
    /**
     * Rendert den barrierefreien Benachrichtigungs-Container (`aria-live="polite"`) sowie alle
     * aktiven Benachrichtigungen inklusive Icon, Text, Schließen-Schaltfläche und Fortschrittsbalken.
     *
     * @returns Das Lit-HTML-Template mit allen aktuellen Benachrichtigungen.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Nimmt ein `"show-notification"`-Ereignis entgegen, fügt die neue Benachrichtigung zunächst
     * unsichtbar hinzu, setzt sie im nächsten Animations-Frame für die CSS-Einblendanimation auf
     * sichtbar und plant das automatische Entfernen nach Ablauf von `time` (Standard: 3000 ms).
     *
     * @param event Benutzerdefiniertes Ereignis mit den Benachrichtigungsdaten vom Typ {@link NotificationDetail}.
     */
    private handleShowNotification;
    /**
     * Blendet eine Benachrichtigung aus (`visible = false`) und entfernt sie nach 200 ms
     * (Dauer der Ausblendanimation) vollständig aus {@link notifications}.
     *
     * @param id Eindeutige Kennung der zu entfernenden Benachrichtigung.
     */
    private removeNotification;
}
declare global {
    interface HTMLElementTagNameMap {
        "notification-widget": NotificationComponent;
    }
}
