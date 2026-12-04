import { BaseWidget } from '../../compositores/base.widget';
/**
 * Kontakt-Widget (`<contact-widget>`) auf Basis von {@link BaseWidget}.
 *
 * Öffnet beim Rendern ein modales Kontaktformular über {@link ModalForm} mit Eingabefeldern
 * für E-Mail-Adresse, Betreff und Nachricht, übermittelt ausgefüllte Anfragen über
 * {@link emailClient.request} an den E-Mail-Service und gibt über {@link NotificationHandler}
 * eine Erfolgs- oder Fehlermeldung aus.
 */
export declare class ContactWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    /**
     * Baut das modale Kontaktformular über {@link ModalForm} auf, zeigt es an und versendet
     * nach Bestätigung die eingegebene E-Mail-Adresse, den Betreff und die Nachricht über
     * {@link emailClient.request}. Bei Erfolg oder Fehler wird eine Benachrichtigung über
     * {@link NotificationHandler} ausgelöst.
     *
     * @returns Ein Promise, das aufgelöst wird, sobald das Kontaktformular abgebrochen oder vollständig verarbeitet wurde.
     */
    render(): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "contact-widget": ContactWidget;
    }
}
