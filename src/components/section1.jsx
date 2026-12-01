export const Section1 = () => {
  return (
    <section className="flex justify-between items-start max-w-7xl m-auto w-full">
      <div>
        <div>
          <div className="pb-[24] flex gap-[8] items-center">
            <p className="text-[#A04028] text-[11px]">ARCHITECTURE & THOUGHT</p>
            <p className="text-[#444748] text-[16px]">—</p>
            <p className="text-[#444748] text-[11px]">LEAD ESSAY</p>
          </div>
        </div>
        <div>
          <h1 className="pb-[24] pr-[11.6] text-[#1C1C17] text-[56px] max-w-[620.5]">
            The Quiet Architecture of Solitude: Designing Spaces for
            Contemplation
          </h1>
        </div>
        <div>
          <p className="text-[#444748] text-[19px] max-w-[610] pb-[40] pr-[22]">
            An exploration of how intentional silence, daylight, and unadorned
            surfaces shape our capacity for deep reflection in an increasingly
            noisy world.
          </p>
        </div>
        <div className="flex justify-between pt-[16] max-w-[632] border-t border-[#ECE8E0]">
          <p className="text-[#444748] text-[11px]">
            JULIAN VANCE  ·  OCT 14, 2024  ·  7 MIN READ
          </p>
          <div className="flex gap-[8] items-center">
            <p className="text-[#1C1C17] text-[11px]">READ ESSAY</p>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-arrow-right preview-icon"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
      <div>
        <img src="./mainsection1.jpg" className="w-[456px] h-[570px]" />
        <div>
          <p className="text-[#444748] text-[11px] pt-[12]">
            Plate I. — Sanctuary of Saint-Pierre, Firminy.
          </p>
        </div>
      </div>
    </section>
  );
};
