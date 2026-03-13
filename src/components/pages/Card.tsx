
type NameProps = {
  status : string;
  isMember: string;
}

export default function Child({status, isMember} : NameProps){
  return(
    <>
      <div>Status: {status}</div>
      <div>Member: {isMember}</div>
    </>
  )
}