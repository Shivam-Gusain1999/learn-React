import Display from "./component/display";
import Buttoncontainer from "./component/button-container";
import Container from "./component/container";
import { useState } from "react";
// import styles from "./App.module.css";

function App() {
  const [calVal, setValue] = useState("")
  const onClickedButton = (event) =>{
    if(event.target.innerText === 'C'){
setValue("");
    }else if(event.target.innerText === '='){
      const result = eval(calVal);
      setValue(result);
    }
    else{ let finalvalue = event.target.innerText;
    let newValue = calVal + finalvalue;
    setValue(newValue);
   }
  }

  return (
    <>
      <Container>
        <Display currentValue={calVal}></Display>
        <Buttoncontainer buttonclick={onClickedButton} ></Buttoncontainer>
      </Container>
    </>
    // <div className={styles.outercontainer}></div>  /// ye wala code main code hai eske place pe <Container> use hua hai////
  );
}

export default App;
