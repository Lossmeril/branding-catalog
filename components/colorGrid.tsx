import { ColorSwatch } from "./colorSwatch";

type GroupedColors = Record<
  string,
  { name: string; token: string; value: string }[]
>;

export function ColorGrid({ groups }: { groups: GroupedColors }) {
  return (
    <div className="not-prose space-y-8">
      {Object.entries(groups).map(([groupName, swatches]) => (
        <section key={groupName}>
          <h3 className="mb-3 text-sm font-semibold tracking-wide text-neutral-500 uppercase">
            {groupName}
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {swatches.map((c) => (
              <ColorSwatch key={c.token} {...c} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
