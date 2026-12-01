export const Section2 = () => {
  return (
    <section>
      <div className="pb-[16] border-b border-[#ECE8E0] max-w-7xl m-auto w-full flex justify-between items-center">
        <p className="text-[#444748] text-[11px]">INDEX CATEGORIES</p>
        <div className="text-[#1C1C17] text-[11px] flex gap-[24]">
          <button className="border-b border-[#1C1C17]">ALL</button>
          <button>DESIGN SYSTEMS</button>
          <button>ARCHITECTURE</button>
          <button>PHILOSOPHY</button>
          <button>CULTURE</button>
          <button>OBSERVATIONS</button>
        </div>
      </div>
    </section>
  );
};
