const DEGREES_PER_RADIAN = 180 / Math.PI;

export const wheelSlots = (count: number, radius: number, initialRotation: number): readonly WheelSlot[] => {
  const step = (2 * Math.PI) / count;
  const offset = initialRotation / DEGREES_PER_RADIAN;
  return Array.from({ length: count }, (_, index) => {
    const angle = step * index + offset;
    return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, angle: angle * DEGREES_PER_RADIAN };
  });
};

export const splitHeading = (text: string): readonly { word: string; start: number }[] =>
  text.split(" ").map((word, index, words) => ({ word, start: words.slice(0, index).join(" ").length + (index > 0 ? 1 : 0) }));
