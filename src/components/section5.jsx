export const Section5 = () => {
  return (
    <section className="flex flex-col justify-center items-center gap-[12] pt-[48] max-w-7xl m-auto w-full">
      <p className="text-[#444748] text-[11px]">CORRESPONDENCE</p>
      <h2 className="text-[#1C1C17] text-[28px]">The Reading Dispatch</h2>
      <p className="text-[#444748] text-[14px] max-w-[430.8] text-center">
        Receive selected unreleased essays, curatorial bibliographies, and
        typography notes directly into your mailbox.
      </p>
      <div className="flex gap-[12] pt-[20]">
        <input
          className="text-[#747878] text-[14px] w-[316] border-b border-[#C4C7C7]"
          type="text"
          name=""
          placeholder="Enter your email address"
          id=""
        />
        <button className="text-[#1C1C17] text-[11px] border border-[#1C1C17] p-3">
          SUBSCRIBE
        </button>
      </div>
      <p className="text-[#444748] text-[11px] pt-[4]">
        DISPATCHED FORTNIGHTLY. NO SPAM, EVER.
      </p>
    </section>
  );
};
