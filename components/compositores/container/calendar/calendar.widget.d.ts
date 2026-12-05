import { TemplateResult } from 'lit';
import { BaseWidget } from '../../base.widget';
/**
 * Beschreibt die aktuelle Datums- oder Terminauswahl im {@link CalendarFilter}.
 *
 * @property startDate Ausgewähltes Einzeldatum oder Startdatum eines Zeitraums.
 * @property endDate Optionales Enddatum bei einer Zeitraumauswahl.
 * @property id Optionale Kennung eines verknüpften Termins.
 */
export interface Selection {
    startDate?: Date;
    endDate?: Date;
    id?: string;
}
/**
 * Auswahlmodus des Kalenders: einzelner Tag (`single`) oder Datumsbereich (`range`).
 */
type Variant = "range" | "single";
/**
 * Repräsentiert einen einzelnen Kalendertag mit optional zugeordneter Termin-ID.
 */
interface Event {
    id?: string;
    date: Date;
}
/**
 * Modales Kalender-Widget zur Auswahl eines einzelnen Datums oder eines Zeitraums.
 * Erweitert {@link BaseWidget}, hebt hinterlegte Termine hervor, bietet Schnellfilter in einer
 * Seitenleiste und meldet die bestätigte Auswahl über das Custom-Event `selection-change`
 * sowie einen Abbruch über `cancel`.
 *
 * @property variant Steuert, ob ein einzelner Tag (`single`) oder ein Zeitraum (`range`) ausgewählt wird.
 * @property events Liste der Termine, die im Kalender markiert und per Klick direkt gewählt werden können.
 * @property years Optionale Liste erlaubter Jahre, die als Jahresfilter erscheinen und die Monatsnavigation begrenzen.
 * @property startDate Vorbelegtes Startdatum des aktiven Filters als Datums-String.
 * @property endDate Vorbelegtes Enddatum des aktiven Filters als Datums-String.
 * @property selectedId Vorbelegte Termin-ID des aktiven Filters.
 */
export declare class CalendarFilter extends BaseWidget {
    static styles: import('lit').CSSResult[];
    variant: Variant;
    events: Event[];
    years: number[];
    startDate?: string;
    endDate?: string;
    selectedId?: string;
    private selectedDate;
    private days;
    private selected;
    private filters;
    private activeFilter?;
    private dialog;
    /**
     * Initialisiert beim Einhängen ins DOM die Schnellfilter, übernimmt eine eventuell
     * vorbelegte Datumsauswahl und berechnet die anzuzeigenden Kalendertage.
     */
    connectedCallback(): void;
    /**
     * Synchronisiert die interne Auswahl mit den aktuell gesetzten Properties, aktualisiert
     * das Kalenderraster und öffnet das Widget als modales Dialogfenster.
     */
    showModal(): void;
    /**
     * Rendert den modalen Kalenderdialog inklusive Filter-Seitenleiste, Monatskopf,
     * Wochentagsleiste, Tagesraster und Aktionsschaltflächen.
     *
     * @returns Das gerenderte Lit-Template des Kalender-Widgets.
     */
    render(): TemplateResult<1>;
    /**
     * Rendert die Seitenleiste mit allen verfügbaren Zeitraum- und Jahresschnellfiltern
     * und hebt den aktuell aktiven Filter hervor.
     *
     * @returns Das Lit-Template der Filter-Seitenleiste.
     */
    private renderSidebar;
    /**
     * Rendert die Kopfzeile des Kalenders mit dem aktuellen Monat und Jahr sowie
     * Navigationspfeilen zum Blättern in den Vor- bzw. Folgemonat.
     *
     * @returns Das Lit-Template der Kalenderkopfzeile.
     */
    private renderCalendarHeader;
    /**
     * Rendert die Spaltenüberschriften der sieben Wochentage von Montag bis Sonntag.
     *
     * @returns Das Lit-Template der Wochentagsleiste.
     */
    private renderWeekdays;
    /**
     * Rendert alle 42 Tageskacheln der aktuellen Monatsansicht mit ihren dynamischen
     * Zustandsklassen und Klick-Handlern.
     *
     * @returns Das Lit-Template des Tagesrasters.
     */
    private renderDays;
    /**
     * Rendert die Fußzeile des Dialogs mit den Schaltflächen zum Abbrechen und Bestätigen
     * der getroffenen Auswahl.
     *
     * @returns Das Lit-Template der Aktionsleiste.
     */
    private renderActions;
    /**
     * Blättert die angezeigte Monatsansicht um einen Monat vor oder zurück.
     * Sind über `years` erlaubte Jahre vorgegeben, wird ein Wechsel außerhalb dieses Bereichs verhindert.
     *
     * @param direction Richtung der Navigation: `-1` für den vorherigen Monat, `1` für den nächsten Monat.
     */
    private navigate;
    /**
     * Ermittelt anhand von {@link isSameDay} und {@link isDayInRange} alle CSS-Klassen
     * für eine einzelne Tageskachel (z. B. heutiger Tag, Termin vorhanden, Einzel- oder Bereichsauswahl).
     *
     * @param day Der zu bewertende Kalendertag inklusive optionaler Termin-ID.
     * @returns Ein Zuordnungsobjekt von CSS-Klassennamen auf boolesche Aktivierungsflags.
     */
    private getDayClasses;
    /**
     * Berechnet das vollständige 6-Wochen-Raster (42 Tage) für den aktuell angezeigten Monat,
     * einschließlich der führenden Tage des Vormonats und der auffüllenden Tage des Folgemonats.
     */
    private updateCalendarDays;
    /**
     * Erstellt einen Tageseintrag für das gegebene Datum und verknüpft ihn per {@link isSameDay}
     * mit einer passenden Termin-ID aus `events`, falls an diesem Tag ein Termin existiert.
     *
     * @param date Das Kalenderdatum der zu erzeugenden Tageskachel.
     * @returns Das erstellte Tagesobjekt mit Datum und optionaler Termin-ID.
     */
    private createDay;
    /**
     * Verarbeitet einen Klick auf eine Tageskachel und aktualisiert je nach `variant`
     * entweder die Einzelauswahl (inklusive Termin-ID) oder Start- und Enddatum eines Zeitraums.
     *
     * @param day Der angeklickte Kalendertag.
     */
    private onClick;
    /**
     * Wendet einen Schnellfilter aus der Seitenleiste im Zeitraum-Modus an
     * (entweder „Gesamt“, eine relative Tagesanzahl oder ein komplettes Kalenderjahr).
     *
     * @param filter Der ausgewählte Filtereintrag aus der Seitenleiste.
     */
    private onFilter;
    /**
     * Schließt den Kalenderdialog ohne Übernahme der Auswahl und löst das Event `cancel` aus.
     */
    private onCancel;
    /**
     * Schließt den Kalenderdialog, formatiert Start- und Enddatum lokal im Format `YYYY-MM-DD`
     * und sendet die Auswahl im Custom-Event `selection-change` nach außen.
     */
    private onSubmit;
}
declare global {
    interface HTMLElementTagNameMap {
        "calendar-widget": CalendarFilter;
    }
}
export {};
