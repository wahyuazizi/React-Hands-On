

export default function MenuBar() {
  return (
    <div className="hidden md:block">
      <div className="flex space-x-4">
        <a href="#" aria-current="page" className="rounded-md bg-violet-100 px-3 py-2 font-medium text-violet-950 hover:text-violet-700">Home</a>
        <a href="#" className="rounded-md px-3 py-2 font-medium text-violet-950 hover:text-violet-700">About Us</a>
        <a href="#" className="rounded-md px-3 py-2 font-medium text-violet-950 hover:text-violet-700">Process</a>
        <a href="#" className="rounded-md px-3 py-2 font-medium text-violet-950 hover:text-violet-700">Careers</a>
      </div>
    </div>
  )
}