import { TemplateResult } from 'lit';
import { BaseInput } from '../../form/base.input';
/**
 * Beschreibt eine einzelne Prüfbedingung für das {@link ChecklistWidget}.
 *
 * @property message Verständliche Beschreibung der jeweiligen Anforderung.
 * @property valid Gibt an, ob die Anforderung aktuell erfüllt ist (`true`) oder noch offen (`false`).
 */
export interface Requirements {
    message: string;
    valid: boolean;
}
/**
 * Kompaktes Checklisten-Widget zur Anzeige von Validierungsanforderungen (z. B. bei Eingabefeldern).
 * Erweitert {@link BaseInput} und blendet sich automatisch aus, wenn keine Einträge in `requirements`
 * vorliegen oder alle Anforderungen erfüllt sind. Solange mindestens eine Anforderung unerfüllt ist,
 * werden alle Einträge mit Erfüllt-/Offen-Symbol dargestellt.
 *
 * @property requirements Liste aller zu prüfenden Anforderungen ({@link Requirements}) mit Text und aktuellem Status.
 * @property title Optionale Überschrift über der Anforderungsliste.
 */
export declare class ChecklistWidget extends BaseInput {
    static styles: import('lit').CSSResult[];
    requirements: Requirements[];
    title: string;
    /**
     * Rendert die Anforderungsliste als barrierefreien Hinweisbereich (`role="alert"`),
     * sofern mindestens eine Anforderung noch nicht erfüllt ist.
     *
     * @returns Das Lit-Template der Checkliste oder ein leeres Template bzw. `nothing`, wenn alles erfüllt ist.
     */
    render(): TemplateResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "checklist-widget": ChecklistWidget;
    }
}
