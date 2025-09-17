import './App.css'
import ClickCount from './clickCount'
import Score from './Score'
function App() {
  const handelClick = (n) => {
    alert(`clicked me 2: ${n + 2}`)
  }
  return (
    <>
      <button onClick={() => alert("Clicked")}> Click Me</button>
      <button onClick={() => handelClick(4)}> Click Me 2</button>
      <br />
      <div>
        <ClickCount></ClickCount>
      </div>
      <Score></Score>
    </>
  )
}


export default App
