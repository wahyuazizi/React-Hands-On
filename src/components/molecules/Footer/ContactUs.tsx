
import ItemIcon from './../../atoms/Footer/ItemIcon';
import ItemLink from './../../atoms/Footer/ItemLink';
import ItemTitle from './../../atoms/Footer/ItemTitle';

export default function ContactUs(){
  return(
    <div className="flex flex-col gap-2">
      <ItemTitle/>
      <div className="flex flex-row gap-2 justify-center items-center">
        <ItemIcon/>
        <ItemLink/>
      </div>
      <div className="flex flex-row gap-2 justify-center items-center">
        <ItemIcon/>
        <ItemLink/>
      </div>
      <div className="flex flex-row gap-2 justify-center items-center">
        <ItemIcon/>
        <ItemLink/>
      </div>
    </div>
  )
}