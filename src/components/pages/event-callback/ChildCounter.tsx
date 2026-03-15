
type CounterButtonProps = {
  label: string;
  onClick: () => void;
}

export default function ChildCounter({label, onClick}: CounterButtonProps){
  return(
    <>
      <button 
        onClick={onClick}
        className="p-4 bg-violet-600 text-white rounded-2xl hover:bg-violet-800">
          {label}
          </button>

    </>
  )
}