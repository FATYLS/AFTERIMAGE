import { BagDrawer } from "@/components/BagDrawer";
import { BagProvider } from "@/components/BagProvider";
import { Campaign } from "@/components/Campaign";
import { Collection } from "@/components/Collection";
import { Finale } from "@/components/Finale";
import { Hero } from "@/components/Hero";
import { Loader } from "@/components/Loader";
import { Lookbook } from "@/components/Lookbook";
import { Manifesto } from "@/components/Manifesto";
import { MotionFocus } from "@/components/MotionFocus";
import { Nav } from "@/components/Nav";
import { People } from "@/components/People";
import { Shop } from "@/components/Shop";

export default function Home() {
  return (
    <BagProvider>
      <Loader />
      <Nav />
      <main id="top">
        <Hero />
        <Manifesto />
        <Campaign />
        <Collection />
        <MotionFocus />
        <Lookbook />
        <Shop />
        <People />
      </main>
      <Finale />
      <BagDrawer />
    </BagProvider>
  );
}
