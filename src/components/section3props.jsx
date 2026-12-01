export const Section3props = (props) => {
  return (
    <div className="max-w-[272]">
      <div>
        <img className="pb-[16]" src={props.imgurl} alt="" />
      </div>
      <div>
        <p className="text-[11px] text-[#444748] pb-[8]">{props.garchig}</p>
      </div>
      <div className="max-w-[272]">
        <p className="text-[22px] text-[#1C1C17] pb-[8]">{props.title}</p>
      </div>
      <div>
        <div className="pb-[16]">
          <p className="text-[#444748] text-[14px]">{props.script}</p>
        </div>
      </div>
      <div>
        <p className="text-[#444748] text-[11px]">{props.writer}</p>
      </div>
    </div>
  );
};
