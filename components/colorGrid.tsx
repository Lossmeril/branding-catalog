import { BrandColor, BrandGradient, BrandPalette } from "@/types/brandTypes";

interface ColorSwatchProps {
  color: BrandColor;
}

const ColorSwatch: React.FC<ColorSwatchProps> = ({ color }) => {
  return (
    <div className="rounded-lg p-2 border border-gray-200 mb-6 w-full">
      <div
        className="rounded w-full h-20 mb-2"
        style={{ backgroundColor: color.hex }}
      ></div>
      <p className="text-left font-light text-gray-400 mb-4 border-b border-gray-200 pb-1">
        {color.name}
      </p>
    </div>
  );
};

interface ColorGridProps {
  groups: BrandPalette[];
}

export const ColorGrid: React.FC<ColorGridProps> = ({ groups }) => {
  return (
    <div className="space-y-8">
      {groups.map((group) => (
        <div key={group.name}>
          <h3 className="text-xl font-semibold mb-4">{group.name}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
            {group.colors.map((color) => (
              <ColorSwatch key={color.name} color={color} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

interface GradientSwatchProps {
  gradient: BrandGradient;
}

export const GradientSwatch: React.FC<GradientSwatchProps> = ({ gradient }) => {
  const gradientStyle = {
    background: `transparent linear-gradient(90deg, ${gradient.gradient.colors
      .map((c) => `${c.hex} ${c.position}`)
      .join(", ")})`,
  };

  return (
    <div className="rounded-lg p-2 border border-gray-200 mb-6">
      <div
        className="rounded w-full mb-2 h-20 flex flex-row items-end justify-start px-4 py-2 text-lg text-white font-bold"
        style={gradientStyle}
      ></div>
      <p className="text-left font-light text-gray-400 mb-4 border-b border-gray-200 pb-1">
        {gradient.name}
      </p>
      <div className="w-full h-6 relative">
        {gradient.gradient.colors.map((color, index) => (
          <div
            key={index}
            className="absolute bottom-0 text-xs text-gray-400 font-mono font-light last:-translate-x-full"
            style={{
              left: color.position,
              color: color.hex,
            }}
          >
            {color.hex}
            <br />
            <span className="text-gray-400 align-super text-[8px]">
              {color.position}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
