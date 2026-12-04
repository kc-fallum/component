import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Konfiguration für die Komponente `upload-input` ({@link UploadWidget}).
 */
declare const meta: Meta;
export default meta;
type Story = StoryObj;
/**
 * Standard-Story des Datei-Upload-Felds mit konfigurierbaren Dateitypen, Limits und Hinweistexten.
 */
export declare const defaultStory: Story;
/**
 * Story für Mehrfach-Upload mit aktivierter Ordnerauswahl.
 */
export declare const withDirectoryUpload: Story;
/**
 * Story im deaktivierten Zustand.
 */
export declare const disabled: Story;
