export type BrandColor = {
  name: string;
  hex: string;
  rgb?: string;
  cmyk?: string;
  ral?: string;
  pantone?: string;
  codeToken?: string;
};

export type BrandPalette = {
  name: string;
  colors: BrandColor[];
};

export type BrandGradient = {
  name: string;
  gradient: { colors: { hex: string; position: string }[] };
};
