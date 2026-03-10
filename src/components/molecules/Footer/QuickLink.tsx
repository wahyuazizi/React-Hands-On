
import ItemLink from './../../atoms/Footer/ItemLink';
import ItemTitle from './../../atoms/Footer/ItemTitle';

export default function QuickLink(){
  return(
    <div className="flex flex-col gap-2">
      <ItemTitle/>
      <ItemLink/>
      <ItemLink/>
      <ItemLink/>
      <ItemLink/>
    </div>
  )
}