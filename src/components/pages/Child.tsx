import Card from "./Card"


type NameProps = {
  name: string
  statusValue: string
  memberValue: string
}

export default function Child({name, statusValue, memberValue} : NameProps){
  return(
    <>
      <div>Value from Parent:</div>
      <h1>Name: {name}</h1>
      <Card status={statusValue} isMember={memberValue}/>
    </>
  )
}