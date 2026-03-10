
import './App.css'
import Badge from './components/atoms/Badge';
import Box from './components/atoms/Box';
import Button from './components/atoms/Button';


function App() {

  return (
    <>
      <Badge/>
      <Box/>
      <Button/>
      <div className="flex h-screen items-center justify-center bg-amber-400">
        <h1 className="font-bold text-white">AYoo</h1>
      </div>
    </>
  )
}

export default App
