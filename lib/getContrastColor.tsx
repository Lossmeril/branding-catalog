function getContrastTextColor(hex: string): string {
  // Remove #
  const cleanHex = hex.replace("#", "");

  // Convert to RGB
  const r = parseInt(cleanHex.substring(0, 2), 16) / 255;
  const g = parseInt(cleanHex.substring(2, 4), 16) / 255;
  const b = parseInt(cleanHex.substring(4, 6), 16) / 255;

  // Convert to linear RGB
  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

  const R = toLinear(r);
  const G = toLinear(g);
  const B = toLinear(b);

  // Relative luminance
  const luminance = 0.2126 * R + 0.7152 * G + 0.0722 * B;

  // Contrast decision
  return luminance > 0.4 ? "#333" : "#ffffff";
}
export default getContrastTextColor;
