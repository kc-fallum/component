import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Metadaten für die {@link SearchWidget}-Komponente (`search-bar`).
 * Konfiguriert Titel, automatische Dokumentation und interaktive Steuerelemente.
 */
declare const meta: Meta;
export default meta;
/** Story-Typdefinition für die {@link SearchWidget}-Geschichten. */
type Story = StoryObj;
/**
 * Standard-Story der {@link SearchWidget}-Komponente mit Ergebnis-Dropdown und Aktions-Slot.
 */
export declare const defaultStory: Story;
/**
 * Reine Filter-Suchleiste ohne eigenes Ergebnis-Dropdown (z. B. zum Filtern externer Tabellen).
 */
export declare const withoutDropdown: Story;
