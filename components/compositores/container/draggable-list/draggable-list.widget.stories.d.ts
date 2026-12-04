import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Metadaten für die sortierbare Liste `draggable-list` ({@link DraggableList}).
 */
declare const meta: Meta;
export default meta;
/** Story-Typdefinition für die {@link DraggableList}-Geschichten. */
type Story = StoryObj;
/**
 * Standard-Story für die vertikal sortierbare Liste mit Drag-Griff und Verschiebe-Schaltflächen.
 */
export declare const defaultStory: Story;
/**
 * Horizontale Darstellung ohne zusätzliche vertikale Sortier-Buttons.
 */
export declare const horizontal: Story;
