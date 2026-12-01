import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Main } from "@/components/main";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-[#ECE8E0] max-w-[1280]">
      <Header />
      <Main />
      <Footer />
    </div>
  );
}
