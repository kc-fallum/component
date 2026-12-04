import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Konfiguration für das aufklappbare Element {@link AccordionItem} (`<accordion-item>`).
 * Definiert die interaktiven Steuerelemente für Zustand, Darstellung und Texte in Storybook.
 */
declare const meta: Meta;
export default meta;
/**
 * Hilfstyp für einzelne Storybook-Geschichten des {@link AccordionItem}.
 */
type Story = StoryObj;
/**
 * Standard-Story für ein eingeklapptes {@link AccordionItem} mit Titel, Beschreibung und Inhalts-Slot.
 */
export declare const defaultStory: Story;
/**
 * Geöffnete Variante des {@link AccordionItem}, die den Inhaltsbereich unmittelbar anzeigt.
 */
export declare const openStory: Story;
/**
 * Gesperrte Variante des {@link AccordionItem}, bei der das Auf- und Zuklappen deaktiviert ist.
 */
export declare const disabledStory: Story;
