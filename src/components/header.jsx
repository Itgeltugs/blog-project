export const Header = () => {
  return (
    <header className="max-w-7xl m-auto w-full">
      <div className="flex justify-between items-center border-b border-[#ECE8E0] p-[22px]">
        <h2 className="text-[28px] text-[#1C1C17]">The Monograph</h2>
        <nav className="flex gap-[32px] text-[16px] text-[#444748]">
          <p className="border-b">ESSAYS</p>
          <p>ARCHIVE</p>
          <p>ABOUT</p>
          <p>NEWSLETTER</p>
          <p>SEARCH</p>
        </nav>
        <p className="text-[16px] text-[#444748]">ACCOUNT</p>
      </div>
    </header>
  );
};
