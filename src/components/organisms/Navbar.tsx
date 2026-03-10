
import Logo from '../atoms/Hero/Logo';
import MenuBar from '../atoms/Hero/MenuBar';
import Button from '../atoms/Hero/Button';

export default function Navbar(){
  return (
    <nav className="flex flex-1 items-center justify-between w-auto top-0 sticky z-99 bg-violet-50/75 p-4 rounded-xl">
      <Logo/>
      <MenuBar/>
      <Button/>
    </nav>
  )
}