import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Metadaten für das Paginierungs-Widget `pagination-widget` ({@link PaginationWidget}).
 */
declare const meta: Meta;
export default meta;
/** Story-Typdefinition für die {@link PaginationWidget}-Geschichten. */
type Story = StoryObj;
/**
 * Standard-Story für das Paginierungs-Widget auf einer mittleren Seite.
 */
export declare const defaultStory: Story;
/**
 * Zustand auf der ersten Seite mit deaktivierter Zurück-Schaltfläche.
 */
export declare const firstPage: Story;
/**
 * Zustand auf der letzten Seite mit deaktivierter Weiter-Schaltfläche.
 */
export declare const lastPage: Story;
