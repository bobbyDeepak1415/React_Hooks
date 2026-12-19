import React, { useEffect, useState } from 'react'

const Demo = () => {

  const [count,setCount]=useState(0)

// useEffect(()=>{
//   setInterval(()=>{

//     setCount(count+1)
//     console.log("func run")
//   },1000)

//   return ()=>setCount(0)
// },[])
  

  return (
    <div>
      <button onClick={()=>{
        setTimeout(()=>{
          console.log("func run")
setCount(count+1)
        },2000)
      }}>Click</button>
      <div>{count}</div>
    </div>
  )
}

export default Demo
