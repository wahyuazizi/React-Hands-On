
import Logo from '../../atoms/Hero/Logo';
import MenuBar from '../../atoms/Hero/MenuBar';
import Button from '../../atoms/Hero/Button';

export default function Navbar(){
  return (
    <nav className="flex flex-1 items-center justify-between w-auto bg-violet-50/75 p-4 rounded-xl mt-4">
      <Logo/>
      <MenuBar/>
      <Button/>
    </nav>
  )
}