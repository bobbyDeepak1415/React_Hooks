import { Route, Routes } from 'react-router-dom'

import Home from './splitting/Home'
import Store from './splitting/Store'
import About from './splitting/About'

const Demo = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<NavWrapper/>}>
          <Route path='/' element={<Home/>}>Home</Route>
          <Route path='/store' element={<Store/>}>Store</Route>
          <Route path='/about' element={<About/>}>About</Route>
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
<Link to='/'>Home</Link>
<Link to='/store'>Store</Link>
<Link to='/about'>About</Link>
    </nav>
    <Suspense>
      <Outlet/>
    </Suspense>
    </div>
  )
}