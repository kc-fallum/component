import { TemplateResult } from 'lit';
import { BaseWidget } from '../../compositores/base.widget';
/**
 * Einzelner Kennzahl-Eintrag für die Statistikzeile innerhalb von {@link TerminCardWidget}.
 *
 * @property label Kurze Textbeschriftung oberhalb des Werts (z. B. `"Ø"` oder `"€"`), wenn kein Icon gesetzt ist.
 * @property icon Optionale FontAwesome-Icon-Klasse für die Beschriftung oberhalb des Werts.
 * @property iconColor Optionale CSS-Farbe für das Icon in der Beschriftung.
 * @property value Anzeigewert der Kennzahl.
 * @property tooltip Optionaler Tooltip-Text (`title`-Attribut) für den Wert.
 * @property dataId Optionales `data-id`-Attribut für den Wert-Knoten in Tests.
 */
export interface TerminCardStat {
    label?: string;
    icon?: string;
    iconColor?: string;
    value: string | number;
    tooltip?: string;
    dataId?: string;
}
/**
 * Einheitliche Terminkarte (`<termin-card>`) auf Basis von {@link CardWidget} (`variant="primary"`).
 * Stellt Titel, Datum, Beschreibung, eine unten bündig über dem Button verankerte Statistikzeile
 * sowie einen Aktionsbutton im Footer dar. Im `loading`-Modus werden passende {@link SkeletonWidget}-Platzhalter angezeigt.
 *
 * Unterstützte Slots:
 * - `action`: Optionale Aktion rechts in der Kopfzeile (z. B. `<context-menu-widget>` im Dashboard).
 *
 * @property title Überschrift des Termins in der Kopfzeile.
 * @property date Formatiertes Datum des Termins unterhalb des Titels.
 * @property description Optionale Beschreibung des Termins im Hauptbereich; nimmt verfügbaren Platz oberhalb der Statistiken ein.
 * @property stats Liste der darzustellenden Kennzahlen vom Typ {@link TerminCardStat}.
 * @property actionLabel Beschriftung des primären Aktionsbuttons in der Fußzeile.
 * @property actionDisabled Deaktiviert den Aktionsbutton bei `true`.
 * @property loading Zeigt Ladeplatzhalter ({@link SkeletonWidget}) anstelle des Karteninhalts an.
 */
export declare class TerminCardWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    title: string;
    date: string;
    description: string;
    stats: TerminCardStat[];
    actionLabel: string;
    actionDisabled: boolean;
    loading: boolean;
    /**
     * Rendert die Terminkarte auf Basis von {@link CardWidget}. Im `loading`-Zustand werden
     * dieselben Layout-Container verwendet und fehlende Inhalte direkt durch semantische
     * {@link SkeletonWidget}-Platzhalter ersetzt.
     *
     * @returns Das Lit-{@link TemplateResult} der Karte.
     */
    render(): TemplateResult;
    /**
     * Rendert die Beschriftung einer Kennzahl als Icon (optional eingefärbt) oder Text.
     *
     * @param stat Der darzustellende {@link TerminCardStat}-Eintrag.
     * @returns Das HTML-Template des Labels oder `nothing`.
     */
    private renderStatLabel;
    /**
     * Löst das Ereignis `termin-open` aus, sobald der Footer-Button betätigt wird.
     */
    private handleOpen;
}
declare global {
    interface HTMLElementTagNameMap {
        "termin-card": TerminCardWidget;
    }
}
