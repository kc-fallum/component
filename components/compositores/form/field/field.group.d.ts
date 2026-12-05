import { LitElement } from 'lit';
/**
 * Ausrichtung der Eingabeelemente innerhalb einer {@link FieldGroup}.
 */
export type FieldOrientation = "horizontal" | "vertical";
/**
 * Darstellungsart der Elemente innerhalb einer {@link FieldGroup}:
 * `"group"` verbindet Rahmen nahtlos ohne Abstand, `"inline"` ordnet Elemente mit Abstand zentriert an.
 */
export type Fieldvariant = "group" | "inline";
/**
 * Gruppiert ein oder mehrere Formularelemente mit optionaler Beschriftung und Beschreibungstext.
 * Ein Klick auf das Label fokussiert das erste fokussierbare Element im Slot, und Kindelemente
 * ohne eigenes Label-Attribut übernehmen automatisch das Label der Gruppe.
 *
 * @property orientation Ausrichtung der Kindelemente im Slot gemäß {@link FieldOrientation}.
 * @property variant Darstellungsart der Gruppierung gemäß {@link Fieldvariant}.
 * @property label Optionale Überschrift oberhalb der Formularelemente.
 * @property description Optionaler Hilfs- oder Beschreibungstext unterhalb der Formularelemente.
 */
export declare class FieldGroup extends LitElement {
    static styles: import('lit').CSSResult[];
    orientation: FieldOrientation;
    variant: Fieldvariant;
    label: string;
    description: string;
    /**
     * Rendert das Label, den ausgerichteten Slot-Container für die Eingabefelder
     * sowie den optionalen Beschreibungstext.
     *
     * @returns Das gerenderte HTML-Template der Feldgruppe.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Fokussiert beim Klick auf das Label das erste fokussierbare Element im Standard-Slot.
     */
    private handleLabelClick;
    /**
     * Überträgt das Gruppen-Label bei Änderungen im Slot an alle Kindelemente,
     * die eine `label`-Eigenschaft besitzen, aber noch kein eigenes `label`-Attribut gesetzt haben.
     */
    private handleSlotChange;
}
declare global {
    interface HTMLElementTagNameMap {
        "field-group": FieldGroup;
    }
}
