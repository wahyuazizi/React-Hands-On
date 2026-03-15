// import Card from "./Card"


// type NameProps = {
//   name: string
//   statusValue: string
//   memberValue: string
// }

type ChildButtonProps = {
  onButtonClick : (nama:string) => void;
}

// export default function Child({name, statusValue, memberValue} : NameProps){
// event callback
export default function Child({onButtonClick}: ChildButtonProps){
  return(
    <>
      <button 
      className="px-6 py-3 bg-amber-600 text-white rounded-2xl hover:bg-amber-700"
      onClick={() => onButtonClick("Wahyu")}
      >
        Tampilkan alert
      </button>
    </>
  )
}