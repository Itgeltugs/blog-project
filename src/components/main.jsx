import { Mainheader } from "./mainheader";
import { Section1 } from "./section1";
import { Section2 } from "./section2";
import { Section3 } from "./section3";
import { Section4 } from "./section4";
import { Section5 } from "./section5";

export const Main = () => {
  return (
    <main className="flex flex-col bg-[#F1EDE6] gap-16 justify-center pt-[32] pb-[128] pr-[48] pl-[48]">
      <Mainheader />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <Section5 />
    </main>
  );
};
