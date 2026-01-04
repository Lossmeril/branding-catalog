import { BrandPalette } from "@/types/brandTypes";

export const BrandColors: BrandPalette[] = [
  {
    name: "Primary",
    colors: [
      {
        name: "Primary Blue",
        hex: "#1E3A8A",
        rgb: "30, 58, 138",
        cmyk: "78, 58, 0, 46",
        pantone: "PMS 2747 C",
        codeToken: "color-primary-blue",
      },
      {
        name: "Primary Light Blue",
        hex: "#3B82F6",
        rgb: "59, 130, 246",
        cmyk: "76, 47, 0, 0",
        pantone: "PMS 285 C",
        codeToken: "color-primary-light-blue",
      },
    ],
  },
  {
    name: "Secondary",
    colors: [
      {
        name: "Secondary Green",
        hex: "#10B981",
        rgb: "16, 185, 129",
        cmyk: "91, 0, 65, 27",
        pantone: "PMS 3395 C",
        codeToken: "color-secondary-green",
      },
      {
        name: "Secondary Light Green",
        hex: "#6EE7B7",
        rgb: "110, 231, 183",
        cmyk: "52, 0, 21, 0",
        pantone: "PMS 3375 C",
        codeToken: "color-secondary-light-green",
      },
    ],
  },
];

export const BrandGradients = [
  {
    name: "Wolkerovo údolí",
    gradient: {
      colors: [
        { hex: "#c2db76", position: "0%" },
        { hex: "#73c37c", position: "30%" },
        { hex: "#116f57", position: "86%" },
        { hex: "#224d46", position: "100%" },
      ],
    },
  },
  {
    name: "Jarní Kociánka",
    gradient: {
      colors: [
        { hex: "#f2f3b8", position: "0%" },
        { hex: "#d4e171", position: "30%" },
        { hex: "#8dc63f", position: "75%" },
        { hex: "#009444", position: "100%" },
      ],
    },
  },
  {
    name: "Západ nad Andrlovým Chlumem",
    gradient: {
      colors: [
        { hex: "#fbb162", position: "0%" },
        { hex: "#f37053", position: "30%" },
        { hex: "#ff1b6b", position: "85%" },
        { hex: "#b31551", position: "100%" },
      ],
    },
  },
];
