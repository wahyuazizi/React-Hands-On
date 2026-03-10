
import HeroH1 from '../../atoms/Hero/HeroH1';
import HeroSubH1 from '../../atoms/Hero/HeroSubH1';


export default function HeroTitle(){
  return (
    <div className="flex flex-col mb-2">
      <HeroH1/>
      <HeroSubH1/>
    </div>
  )
}