import React from 'react'
import { Route, Routes } from 'react-router-dom'

const Demo = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<NavWrapper/>}>
          <Route></Route>
          <Route></Route>
          <Route></Route>
        </Route>
      </Routes>
    </div>
  )
}

export default Demo


function NavWrapper(){
  return (
    <div>

    <nav>

    </nav>
    <Suspense>
      <Outlet/>
    </Suspense>
    </div>
  )
}