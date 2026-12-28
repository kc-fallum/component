import { LitElement } from 'lit';
/**
 * Standard-Seitenlayout (`page-layout`) für alle Ansichten der Plattform.
 *
 * Bietet folgende benannte Slots sowie den Standard-Slot:
 * - `sidebar` – optionale Seitenleiste
 * - `badge` – optionales Abzeichen oder Symbol links neben dem Seitentitel
 * - `header-actions` – Aktions-Schaltflächen im Kopfbereich (werden unter `31.25rem` Container-Breite ausgeblendet, sobald der `fab`-Slot belegt ist)
 * - `mobile-action` – kompakte Aktion rechts im Kopfbereich für schmale Ansichten unter `48rem` Container-Breite
 * - `main` – Hauptinhalt der Seite
 * - Standard-Slot – zusätzlicher Inhalt unterhalb von `main`
 * - `footer` – optionaler eigener Footer (Standardinhalt: {@link FooterWidget}, ausblendbar über `hideFooter`)
 * - `drawer` – optionaler rechts angedockter Split-View-Drawer (z. B. {@link DrawerWidget})
 * - `fab` – schwebender Aktions-Button unten rechts für schmale Ansichten unter `31.25rem` Container-Breite
 *
 * Das Umschalten zwischen `header-actions` und `fab` erfolgt rein über CSS-Container-Queries.
 *
 * @property title Hauptüberschrift im Kopfbereich der Seite.
 * @property description Optionale Unterüberschrift bzw. Kurzbeschreibung unterhalb des Titels.
 * @property hideFooter Blendet bei `true` den gesamten Footer-Bereich inklusive des standardmäßigen {@link FooterWidget} aus.
 * @property drawerOpen Reflektiert, ob ein zugewiesenes Drawer-Panel im `drawer`-Slot aktuell geöffnet ist.
 */
export declare class PageLayoutWidget extends LitElement {
    static styles: import('lit').CSSResult[];
    title: string;
    description: string;
    hideFooter: boolean;
    drawerOpen: boolean;
    private hasFab;
    /**
     * Registriert den Listener zur Synchronisation des Öffnungszustands eines eingebetteten Drawers.
     */
    connectedCallback(): void;
    /**
     * Entfernt den Drawer-Status-Listener beim Aushängen der Komponente.
     */
    disconnectedCallback(): void;
    /**
     * Rendert die vollständige Seitenstruktur mit Seitenleiste, Kopfbereich, Inhalts-Slots,
     * optionalem Footer und mobilem FAB-Container.
     *
     * @returns Das gerenderte Lit-HTML-Template des Seitenlayouts.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Übernimmt den initialen `open`-Zustand eines in den `drawer`-Slot eingesetzten Elements.
     *
     * @param event Das `slotchange`-Ereignis des `drawer`-Slots.
     */
    private handleDrawerSlotChange;
    /**
     * Aktualisiert `drawerOpen`, sobald ein untergeordnetes Drawer-Widget seinen Öffnungsstatus meldet.
     *
     * @param event Das empfangene `"drawer-state-change"`-CustomEvent.
     */
    private handleDrawerStateChange;
    /**
     * Merkt sich, ob der `fab`-Slot belegt ist, damit Header-Aktionen und FAB auf schmalen Ansichten exklusiv bleiben.
     *
     * @param event Das `slotchange`-Ereignis des `fab`-Slots.
     */
    private handleFabSlotChange;
}
declare global {
    interface HTMLElementTagNameMap {
        "page-layout": PageLayoutWidget;
    }
}
