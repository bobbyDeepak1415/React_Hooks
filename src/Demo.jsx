import React, { useState } from 'react'

const Demo = () => {

  const [count,setCount]=useState(0)

  return (
    <div>
      <button onClick={()=>setCount(c0unt+1)}>Click</button>
    </div>
  )
}

export default Demo
