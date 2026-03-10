
import CardSalary from './../../atoms/Section2/CardSalary';
import CardInsurance from './../../atoms/Section2/CardInsurance';
import CardTime from './../../atoms/Section2/CardTime';

export default function Cards(){
  return(
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      <CardSalary/>
      <CardInsurance/>
      <CardTime/>
      <CardSalary/>
      <CardInsurance/>
      <CardTime/>
    </div>
  )
}