
import './App.css'
import List from "./List.tsx";
import Tabel from "./Tabel"

function Header(){
  return(
    <h1>Welcome to My Workspace!</h1>
  )
}

function Paragraph() {
  return <p>This is React TS class</p>
}

function Container() {
  return(
    <div>
      <h2>Apapun ini</h2>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus aperiam, modi dolor assumenda beatae adipisci iusto similique molestiae in voluptatum velit. Maiores alias magni accusamus magnam. Quod, dolor ducimus. Eum.</p>
    </div>
  )
}

function App() {

  const name: string = "Wahyu";
  const username: string = "ilustraziz"

  return (
    <>
    <Header/>
    <Paragraph/>
    <Container/>
    <List/>
    <Tabel/>
      <div>
        <h1>Halo I'm {name.toUpperCase()}</h1>
        <h3>{username}</h3>
      </div>
      
      <div>
        <h2>Hari Senin</h2>
      </div>
      
    </>
  )
}

export default App
