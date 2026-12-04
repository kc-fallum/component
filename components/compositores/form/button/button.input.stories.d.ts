import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Metadaten für die Button-Komponente `button-input` ({@link ButtonInput}).
 */
declare const meta: Meta;
export default meta;
type Story = StoryObj;
/**
 * Interaktive Standard-Story für den Button mit frei konfigurierbarer Größe, Optik, Variante, Zustand und Typ.
 */
export declare const defaultStory: Story;
/**
 * Story für einen primären, ausgefüllten Aktions-Button.
 */
export declare const primary: Story;
/**
 * Story für einen destruktiven Button im Rahmen-Stil (`outline`), z. B. für Löschaktionen.
 */
export declare const destructive: Story;
/**
 * Story für einen kompakten Icon-Button im transparenten `ghost`-Stil.
 */
export declare const ghostIcon: Story;
/**
 * Story für einen Button im Ladezustand (`state="loading"`), der das Lade-Widget anzeigt und gesperrt ist.
 */
export declare const withLoadingState: Story;
/**
 * Story für einen Button im aktiv gedrückten Zustand (`state="active"`).
 */
export declare const withActiveState: Story;
/**
 * Story für einen deaktivierten Button.
 */
export declare const disabled: Story;
/**
 * Story zur Demonstration typischer Button-Kombinationen wie Abbrechen und Bestätigen nebeneinander.
 */
export declare const buttonGroupCombinations: Story;
/**
 * Story zur Demonstration benutzerdefinierter Eckenrundungen über die CSS-Variable `--button-border-radius`.
 */
export declare const customBorderRadius: Story;
