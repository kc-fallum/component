import { Meta, StoryObj } from '@storybook/web-components-vite';
/**
 * Storybook-Metadaten für das Karussell-Widget `carousel-widget` ({@link CarouselWidget}).
 */
declare const meta: Meta;
export default meta;
/** Story-Typdefinition für die {@link CarouselWidget}-Geschichten. */
type Story = StoryObj;
/**
 * Standard-Story für das Karussell-Widget mit drei Slides, Pfeilen und Navigationspunkten.
 */
export declare const defaultStory: Story;
/**
 * Variante ohne Statuspunkte und mit vorausgewähltem zweitem Slide.
 */
export declare const withoutDots: Story;
