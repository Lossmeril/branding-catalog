import getContrastTextColor from "@/lib/getContrastColor";
import { BrandColor, BrandGradient, BrandPalette } from "@/types/brandTypes";

interface ColorSwatchProps {
  color: BrandColor;
}

const ColorSwatch: React.FC<ColorSwatchProps> = ({ color }) => {
  return (
    <div className="rounded-lg border overflow-hidden border-gray-200 mb-6 w-full hover:shadow-sm hover:scale-[101%] hover:cursor-pointer transition-all">
      <div
        className="w-full aspect-square flex justify-start items-end p-2"
        style={{ backgroundColor: color.hex }}
      >
        <p
          className="text-left text-base font-bold leading-none"
          style={{ color: getContrastTextColor(color.hex) }}
        >
          {color.name}
        </p>
      </div>
      <div className="p-2">
        <p className="text-sm font-bold text-gray-500">{color.hex}</p>
        <div className="text-[9px] text-gray-400 space-y-0.2 mt-2">
          {color.rgb && (
            <p>
              <span className="font-bold">RGB:</span> {color.rgb}
            </p>
          )}
          {color.cmyk && (
            <p>
              <span className="font-bold">CMYK:</span> {color.cmyk}
            </p>
          )}
          {color.pantone && (
            <p>
              <span className="font-bold">Pantone:</span> {color.pantone}
            </p>
          )}
          {color.ral && (
            <p>
              <span className="font-bold">RAL:</span> {color.ral}
            </p>
          )}
          {color.codeToken && (
            <p>
              <span className="font-bold">Code:</span> {color.codeToken}
            </p>
          )}
        </div>
      </div>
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
          <h3 className="">{group.name}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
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
    <div className="rounded-lg overflow-hidden border border-gray-200 mb-6">
      <div
        className="w-full h-20 flex flex-row items-end justify-start px-4 py-2 text-lg text-white font-bold"
        style={gradientStyle}
      ></div>
      <div className="p-2">
        <p className="text-left text-base font-semibold text-gray-500 mb-2">
          {gradient.name}
        </p>
        <div className="w-full h-6 relative">
          {gradient.gradient.colors.map((color, index) => (
            <div
              key={index}
              className="absolute bottom-0 text-[9px] font-bold -translate-x-full first:translate-x-0"
              style={{
                left: color.position,
                color: `color-mix(in srgb, black, ${color.hex})`,
              }}
            >
              {color.hex}
              <br />
              <span className="text-gray-400 align-super font-normal">
                {color.position}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
