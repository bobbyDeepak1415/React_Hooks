import React from 'react'
import { getData } from '../getData'

const Store = () => {
  return (
    <div>
      <h2>Store Page</h2>
      <div>
        <button onClick={getData}>Get Data</button>
      </div>
    </div>
  )
}

export default Store
