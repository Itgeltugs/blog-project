import { Section3props } from "./section3props";

export const Section3 = () => {
  return (
    <section className="flex flex-col gap-[40] max-w-7xl m-auto w-full">
      <div className="flex justify-between items-start border-b border-[#ECE8E0]">
        <p className="text-[#1C1C17] text-[22px]">Curated Monographs</p>
        <p className="text-[#444748] text-[11px] pt-[9]">4 READINGS</p>
      </div>
      <div className="flex justify-between max-w-7xl m-auto w-full">
        <Section3props
          imgurl="./section3a.jpg"
          garchig="DESIGN · 5 MIN"
          title="On Deliberate Slowness in Modern Craftsmanship"
          script="Why the refusal to accelerate manual
          precision yields objects that age with…"
          writer="ELENA ROSTOVA"
        />
        <Section3props
          imgurl="./section3b.jpg"
          garchig="CULTURE · 8 MIN"
          title="The Ephemeral Nature of Digital Archives"
          script="Examining bit rot, ephemeral storage clouds, and our delicate
                collective…"
          writer="MARC CHEN"
        />
        <Section3props
          imgurl="./section3c.jpg"
          garchig="VISUALS · 4 MIN"
          title="Typography as Ambient Atmosphere"
          script="How kerning, ligature weight, and leading construct the
                subconscious acoustic…"
          writer="ARIA LINDQVIST"
        />
        <Section3props
          imgurl="./section3d.jpg"
          garchig="TRAVEL · 6 MIN"
          title="Notes from a Hillside Studio in Kyoto"
          script="Reflections on timber joints, rainfall rhythm on copper gutters,
                and finding…"
          writer="JULIAN VANCE"
        />
      </div>
    </section>
  );
};
