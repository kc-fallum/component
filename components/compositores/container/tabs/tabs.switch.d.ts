import { PropertyValues, TemplateResult } from 'lit';
import { BaseWidget } from '../../base.widget';
/**
 * Beschreibt einen einzelnen Tab-Eintrag für die Komponente {@link TabSwitch}.
 *
 * @property id Eindeutige Kennung des Tabs; dient gleichzeitig als Name des zugehörigen Inhalts-Slots.
 * @property label Beschriftung des Tab-Buttons als reiner Text oder Lit-Template.
 */
export interface TabConfig {
    id: string;
    label: TemplateResult | string;
}
/**
 * Visuelle Darstellungsvarianten der Tab-Leiste in {@link TabSwitch}.
 */
export type TabsVariant = "header" | "container" | "bar";
/**
 * Stellt eine barrierefreie Tab-Leiste mit dazugehörigen Inhaltsbereichen dar.
 * Erweitert {@link BaseWidget}, rendert für jeden Eintrag in `tabs` einen benannten Slot
 * und blendet inaktive Bereiche über das native `hidden`-Attribut aus, damit Flex-Layouts
 * erhalten bleiben. Unterstützt Tastaturnavigation (Pfeiltasten, `Home`, `End`) und meldet
 * jeden Tab-Wechsel über das Custom-Event `tab-change`.
 *
 * @property variant Visuelle Variante der Tab-Leiste ({@link TabsVariant}).
 * @property tabs Liste der darzustellenden Tabs ({@link TabConfig}).
 * @property activeTab Optionale Kennung des von außen vorselektierten Tabs; wird mit dem internen Index synchronisiert.
 * @property disabled Sperrt alle Tab-Schaltflächen sowie die Tastaturnavigation, wenn `true`.
 */
export declare class TabSwitch extends BaseWidget {
    static styles: import('lit').CSSResult[];
    variant: TabsVariant;
    tabs: TabConfig[];
    activeTab?: string;
    disabled: boolean;
    private activeIndex;
    /**
     * Synchronisiert den internen `activeIndex`, sobald die Property `activeTab` von außen
     * auf eine gültige Tab-Kennung gesetzt wird.
     *
     * @param changedProperties Map der vor dem Rendern geänderten Properties.
     */
    willUpdate(changedProperties: PropertyValues): void;
    /**
     * Rendert die Tab-Kopfzeile mit {@link ButtonInput}-Elementen sowie alle Tab-Panels mit ihren
     * benannten Slots. Inaktive Panels werden über das native `hidden`-Attribut ausgeblendet.
     *
     * @returns Das gerenderte Lit-Template der Tab-Komponente.
     */
    render(): TemplateResult<1>;
    /**
     * Steuert die Tastaturnavigation innerhalb der Tab-Leiste gemäß WAI-ARIA-Tabs-Muster
     * (Pfeiltasten zum zyklischen Wechseln, `Home` für den ersten und `End` für den letzten Tab)
     * und setzt den Fokus nach dem Wechsel auf den neu aktivierten Tab-Button.
     *
     * @param e Das Tastatur-Event aus dem `tablist`-Container.
     */
    private handleKeydown;
    /**
     * Aktiviert den Tab am angegebenen Index und sendet das Custom-Event `tab-change`
     * mit dem neuen `activeIndex` nach außen.
     *
     * @param index Nullbasierter Index des gewählten Tabs.
     */
    private onClick;
}
declare global {
    interface HTMLElementTagNameMap {
        "tabs-switch": TabSwitch;
    }
}
