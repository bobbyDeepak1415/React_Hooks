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
setCount(count+1)
        },1000)
      }}>Click</button>
      <div>{count}</div>
    </div>
  )
}

export default Demo
