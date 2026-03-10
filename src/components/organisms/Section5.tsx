import DetailSection from "./../molecules/Section5/DetailSection"
import DetailCard from "./../molecules/Section5/DetailCard"

export default function Section5(){
  return (
    <>
    <DetailSection/>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <DetailCard/>
      <DetailCard/>
      <DetailCard/>
      <DetailCard/>
    </div>
    </>
  )
}