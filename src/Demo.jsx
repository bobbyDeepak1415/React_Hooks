import { Link, Outlet, Route, Routes } from 'react-router-dom'

// import Home from './splitting/Home'
// import {Store} from './splitting/Store'
// import About from './splitting/About'
import React, { Suspense } from 'react'

const About=React.lazy(()=>delay(1500).then(()=>import('./splitting/About').then((module)=>{
  return {
    default:module.default
  }
})))

const Home=React.lazy(()=>import('./splitting/Home').then((module)=>(
  {
    default:module.default
  }
)))

const Store=React.lazy(()=>import("./splitting/Store").then((module)=>(
   {
    default:module.Store
  }
)))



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

    <nav style={{display:"flex",alignItems:"center",gap:"20px",fontSize:"2rem"}}>
<Link to='/'>Home</Link>
<Link to='/store'>Store</Link>
<Link to='/about'>About</Link>
    </nav>
    <Suspense fallback={<p>Loading...</p>}>
      <Outlet/>
    </Suspense>
    </div>
  )
}


function delay(timer){
return new Promise((resolve)=>{
  setTimeout(resolve,timer)
})
}