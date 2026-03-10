import Card1 from './../../atoms/Section1/Card1';
import Card2 from './../../atoms/Section1/Card2';
import Card3 from './../../atoms/Section1/Card3';
import Card4 from './../../atoms/Section1/Card4';


export default function Cards(){
  return(
    <div className="flex flex-col  justify-center gap-12 md:flex-row">
      <Card1/>
      <Card2/>
      <Card3/>
      <Card4/>
    </div>
  )
}