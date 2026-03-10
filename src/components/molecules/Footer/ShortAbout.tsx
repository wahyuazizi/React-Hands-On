
import Logo from './../../atoms/Hero/Logo';
import ItemIcon from './../../atoms/Footer/ItemIcon';

export default function QuickLink(){
  return(
    <div className="flex flex-col gap-4 items-center">
      <div className="bg-violet-200 p-2 rounded-2xl">
        <Logo/>
      </div>
      <p>Building the future of technology with innovative solutions and talented people</p>
      <div className="flex flex-row gap-2">
        <ItemIcon/>
        <ItemIcon/>
        <ItemIcon/>
        <ItemIcon/>
      </div>
    </div>
  )
}