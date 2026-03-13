type CountType = {
  count: number
}

export default function ChildCount({count}:CountType){
  return(
    <>
      <p className="text-4xl font-semibold mb-6">{count}</p>
    </>
  )
}