import { stored } from './stored';

export type ToolId = 'share' | 'top' | 'menu' | 'whatsapp';
/** Where a button was dropped, from 0 to 1 of the free space, so it stays on screen at any window size. */
export type Place = { x: number; y: number };
type Toolbox = { otherSide: boolean; small: ToolId[]; places: Partial<Record<ToolId, Place>> };

const initial: Toolbox = { otherSide: false, small: [], places: {} };
const toolbox = stored('toolbox', initial);

export const useToolbox = toolbox.useValue;
export const resetToolbox = () => toolbox.set(initial);

export const toggleSmall = (id: ToolId) => {
  const box = toolbox.get();
  const small = box.small.includes(id) ? box.small.filter((item) => item !== id) : [...box.small, id];
  toolbox.set({ ...box, small });
};
export const placeTool = (id: ToolId, place: Place) => {
  const box = toolbox.get();
  toolbox.set({ ...box, places: { ...box.places, [id]: place } });
};
/** The way to move the buttons without dragging. It brings dragged ones back to their columns. */
export const switchSide = () => {
  const box = toolbox.get();
  toolbox.set({ ...box, otherSide: !box.otherSide, places: {} });
};
