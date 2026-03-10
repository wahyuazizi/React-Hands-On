import TitleCard from "../../atoms/Section5/TitleCard"
import BadgeInfo from "../../atoms/Section5/BadgeInfo"
import Description from "../../atoms/Section5/Description"
import Label from "../../atoms/Section5/Label"
import BadgeCategory from '../../atoms/Section5/BadgeCategory';
import ItemIcon from "../../atoms/Footer/ItemIcon"
import Button from './../../atoms/Hero/Button';
import ListBadgeReq from './ListBadgeReq';

export default function DetailCard() {
  return (
    <div className="flex flex-col justify-between bg-white p-6 rounded-2xl gap-4 hover:shadow-xl">
      <div className="flex flex-row justify-between">
        <TitleCard/>
        <BadgeInfo/>
      </div>
      <div className="flex flex-row gap-2">
        <BadgeCategory/>
        <BadgeCategory/>
      </div>
      <div className="flex flex-row gap-2 text-gray-500">
        <ItemIcon/>
        <p>Jakarta, Indonesia</p>
      </div>
      <div className="flex flex-col items-center gap-4">
        <Description/>
        <Label/>
        <ListBadgeReq/>
      </div>
      <Button/>
    </div>
  )
}