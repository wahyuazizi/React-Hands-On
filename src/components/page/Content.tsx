import HeroSection from './../templates/HeroSection';
import PageSection1 from './../templates/PageSection1';
import PageSection2 from './../templates/PageSection2';


export default function Content(){
  return (
    <main className="w-full">
      <HeroSection/>
      <PageSection1/>
      <PageSection2/>
    </main>
  )
}