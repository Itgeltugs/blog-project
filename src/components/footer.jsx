export const Footer = () => {
  return (
    <footer className="bg-[#F7F3EC] border-t border-[#ECE8E0] ">
      <div className="p-[48] flex flex-col gap-[48] max-w-7xl w-full m-auto">
        <div className="border-b border-[#ECE8E0]  flex gap-[24] pb-[28]">
          <div className="max-w-[378] ">
            <p className="text-[22px] text-[#1C1C17]">The Monograph</p>
            <p className="text-[14px] text-[#444748]">
              An independent editorial quarterly exploring long-form
              architectural essays, continental criticism, and contemporary
              aesthetics.
            </p>
          </div>
          <div className="w-[378] text-[#444748] text-[11px]">
            <p>CURATED INQUIRIES</p>
            <div className="pt-[8] flex flex-wrap gap-[4] max-w-[310]">
              <div className="bg-[#E6E2DB] rounded-[2] pt-[4] pb-[4] pl-[8] pr-[8]">
                <p>Architectural Theory</p>
              </div>
              <div className="bg-[#E6E2DB] rounded-[2] pt-[4] pb-[4] pl-[8] pr-[8]">
                <p>Continental Philosophy</p>
              </div>
              <div className="bg-[#E6E2DB] rounded-[2] pt-[4] pb-[4] pl-[8] pr-[8]">
                <p>Print Culture</p>
              </div>
              <div className="bg-[#E6E2DB] rounded-[2] pt-[4] pb-[4] pl-[8] pr-[8]">
                <p>Typography</p>
              </div>
              <div className="bg-[#E6E2DB] rounded-[2] pt-[4] pb-[4] pl-[8] pr-[8]">
                <p>Spatial Poetics</p>
              </div>
            </div>
          </div>
          <div className="max-w-[378] text-[#444748] flex flex-col gap-[8]">
            <p className="text-[11px]">THE READING DISPATCH</p>
            <p className="text-[14px]">
              Bi-weekly long-form selections and archival marginalia delivered
              to your inbox.
            </p>
            <div className="flex gap-[4] items-center">
              <input
                className="text-[#747878] text-[14px] border-[#C4C7C7] border bg-white pt-[9] pb-[9] pl-[8] pr-[8] w-[270]"
                placeholder="Your email address"
                type="text"
                name=""
                id=""
              />
              <button className="text-[#FFFFFF] text-[12px] bg-black pt-[8] pb-[8] pl-[16] pr-[16] w-[104] h-[32]">
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>
        <div className="flex justify-between">
          <p className="text-[#444748] text-[11px]">
            © 2025 The Monograph Publishing Group. All rights reserved.
          </p>
          <div className="text-[#444748] text-[11px] flex gap-[16]">
            <a href="">Colophon</a>
            <a href="">Index</a>
            <a href="">Syndication</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
