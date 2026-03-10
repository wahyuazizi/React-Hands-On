
import CardSection3 from './../../atoms/Section3/CardSection3'

export default function Cards(){
  return(
    <div className="grid sm:grid-cols-1 gap-8 md:grid-cols-4 mb-16">
      <CardSection3/>
      <CardSection3/>
      <CardSection3/>
      <CardSection3/>
    </div>
  )
}