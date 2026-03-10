import HeroSection from './../templates/HeroSection';
import PageSection1 from './../templates/PageSection1';
import PageSection2 from './../templates/PageSection2';
import PageFooter from './../templates/PageFooter';


export default function Content(){
  return (
    <main className="w-full">
      <HeroSection/>
      <PageSection1/>
      <PageSection2/>
      <PageFooter/>
    </main>
  )
}