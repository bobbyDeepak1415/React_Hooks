// import { Profiler, StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// // import App from './App.jsx'
// import Demo from "./Demo.jsx";
// import { BrowserRouter } from "react-router-dom";


// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     {/* <App /> */}
//     <BrowserRouter>
// <Demo />
//     </BrowserRouter>



//     </StrictMode>,
// );


// console.log("hello")



function display(){
  let val=0

  console.log(val)
  return function(){

    setTimeout(()=>{

      
      val++
      console.log(val)
    },1000)
    
  }
}

const call1=display()
const call2=display()
display()
// call1()
// call1()
// call1()

// call2()
