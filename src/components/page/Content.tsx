import HeroSection from './../templates/HeroSection';
import PageSection1 from './../templates/PageSection1';
import PageSection2 from './../templates/PageSection2';
import PageFooter from './../templates/PageFooter';
import PageSection5 from './../templates/PageSection5';
import PageSection3 from './../templates/PageSection3';


export default function Content(){
  return (
    <main className="w-full">
      <HeroSection/>
      <PageSection1/>
      <PageSection2/>
      <PageSection3/>
      <PageSection5/>
      <PageFooter/>
    </main>
  )
}