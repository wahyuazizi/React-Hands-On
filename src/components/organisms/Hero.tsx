
import HeroTitle from '../molecules/Hero/HeroTitle';
import HeroCta from './../molecules/Hero/HeroCta';
import HeroAlert from './../atoms/Hero/HeroAlert';

export default function Hero(){
  return(
    <main className="flex flex-col justify-center gap-20 h-full items-center">
    <HeroTitle/>
    <HeroCta/>
    <HeroAlert/>
    </main>
  )
}