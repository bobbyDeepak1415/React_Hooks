import { Route, Routes } from 'react-router-dom'

import Home from './splitting/Home'

const Demo = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<NavWrapper/>}>
          <Route path='/' element={<Home/>}>Home</Route>
          <Route path='/' element={<Home/>}>Home</Route>
          <Route path='/' element={<Home/>}>Home</Route>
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