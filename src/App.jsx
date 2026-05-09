import { useRef } from "react";


function App(){
  const chang = useRef();

  const changeText = () => {
    chang.current.innerText = "change text";
    chang.current.style.color = "purple";
  };
  return (
    <div>
    
    <h1 ref={chang} style={{textAlign: "center"}}>In the nama of Allah</h1>
    <button onClick={changeText}>Change Text</button>
    </div>
  );
}
export default App;