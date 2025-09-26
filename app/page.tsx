import About from "@/components/About";
import Art from "@/components/Art";
import Contact from "@/components/Contact";
import CockTails from "@/components/CockTails";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";

export default function Home() {
  return (
   <div>
<Nav/>
<Hero/>
<CockTails/>
<About/>
<Art/>
<Contact/>
   </div>
  );
}
