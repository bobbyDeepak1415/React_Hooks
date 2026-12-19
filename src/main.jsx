// import { Profiler, StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// // import App from './App.jsx'
// import Demo from "./Demo.jsx";
// // import { BrowserRouter } from "react-router-dom";


// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     {/* <App /> */}
//     {/* <BrowserRouter> */}
// <Demo />
//     {/* </BrowserRouter> */}



//     </StrictMode>,
// );


// console.log("hello")



let employee={
  name:"Bobby",
  age:30,
  active:true,
  print(){
  console.log(this.name+" "+this.age)
  }


}


let employee2={
  name:"Deepak",
  age:40,
  active:true,
  


}

employee.print.call(employee2)




