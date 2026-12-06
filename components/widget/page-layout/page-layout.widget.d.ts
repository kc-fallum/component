import { LitElement } from 'lit';
/**
 * Standard-Seitenlayout (`page-layout`) für alle Ansichten der Plattform.
 *
 * Bietet folgende benannte Slots sowie den Standard-Slot:
 * - `sidebar` – optionale Seitenleiste
 * - `badge` – optionales Abzeichen oder Symbol links neben dem Seitentitel
 * - `header-actions` – Aktions-Schaltflächen im Kopfbereich (ab 500 px Breite sichtbar)
 * - `mobile-action` – kompakte Aktion rechts im Kopfbereich für schmale Ansichten bis 768 px Breite
 * - `main` – Hauptinhalt der Seite
 * - Standard-Slot – zusätzlicher Inhalt unterhalb von `main`
 * - `footer` – optionaler eigener Footer (Standardinhalt: {@link FooterWidget}, ausblendbar über `hideFooter`)
 * - `fab` – schwebender Aktions-Button unten rechts für schmale Ansichten unter 500 px Breite
 *
 * Das Umschalten zwischen `header-actions` und `fab` erfolgt rein über CSS-Mediaqueries.
 *
 * @property title Hauptüberschrift im Kopfbereich der Seite.
 * @property description Optionale Unterüberschrift bzw. Kurzbeschreibung unterhalb des Titels.
 * @property hideFooter Blendet bei `true` den gesamten Footer-Bereich inklusive des standardmäßigen {@link FooterWidget} aus.
 */
export declare class PageLayoutWidget extends LitElement {
    static styles: import('lit').CSSResult[];
    title: string;
    description: string;
    hideFooter: boolean;
    /**
     * Rendert die vollständige Seitenstruktur mit Seitenleiste, Kopfbereich, Inhalts-Slots,
     * optionalem Footer und mobilem FAB-Container.
     *
     * @returns Das gerenderte Lit-HTML-Template des Seitenlayouts.
     */
    render(): import('lit-html').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        "page-layout": PageLayoutWidget;
    }
}
