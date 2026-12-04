import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Konfiguration für das Benachrichtigungs-Widget {@link NotificationComponent}
 * (`<notification-widget>`). Ermöglicht das interaktive Auslösen von Toast-Benachrichtigungen
 * über das globale Fenster-Ereignis `"show-notification"`.
 */
declare const meta: Meta;
export default meta;
/**
 * Hilfstyp für einzelne Storybook-Geschichten der {@link NotificationComponent}.
 */
type Story = StoryObj;
/**
 * Standard-Story zum Auslösen einer Erfolgsmeldung über {@link NotificationComponent}.
 */
export declare const defaultStory: Story;
/**
 * Variante für eine Warnmeldung mit längerer Anzeigedauer.
 */
export declare const warningStory: Story;
/**
 * Variante für eine Fehlermeldung mit `role="alert"`.
 */
export declare const errorStory: Story;
