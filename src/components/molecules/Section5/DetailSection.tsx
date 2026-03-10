
import TitleH1 from './../../atoms/Section5/TitleH1';
import SubTitle from './../../atoms/Section5/SubTitle';
import ListBadgeCat from './ListBadgeCat';

export default function TitleSection2(){
  return(
    <div className="flex flex-col gap-4 mb-8 items-center">
      <TitleH1/>
      <SubTitle/>
      <ListBadgeCat/>
    </div>
  )
}