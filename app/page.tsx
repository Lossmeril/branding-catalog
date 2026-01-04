import { BrandColors, BrandGradients } from "@/brand/brand";
import { ColorGrid, GradientSwatch } from "@/components/colorGrid";

const Page = () => {
  return (
    <>
      <h2 className="mt-10">Palette</h2>
      <ColorGrid groups={BrandColors} />

      {BrandGradients && (
        <>
          <h2 className="mt-10">Gradients</h2>
          {BrandGradients.map((gradient) => (
            <GradientSwatch key={gradient.name} gradient={gradient} />
          ))}
        </>
      )}
    </>
  );
};

export default Page;
