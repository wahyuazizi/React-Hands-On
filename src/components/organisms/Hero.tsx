
import HeroCta from './../molecules/HeroCta';
import HeroTitle from './../molecules/HeroTitle';
import HeroAlert from '../atoms/Hero/HeroAlert';

export default function Hero(){
  return(
    <div className="flex flex-col justify-center gap-20 h-full items-center">
    <HeroTitle/>
    <HeroCta/>
    <HeroAlert/>
    </div>
  )
}