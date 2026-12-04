export function canHover() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}
