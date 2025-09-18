import { Link, Outlet, Route, Routes } from 'react-router-dom'
import { Characters } from './hp/App'
import { Navegation } from './components/navegation'
import { Home } from './pages/home'
import { Search } from './pages/search'

export const AppRouter = () => {
  return (
    <Routes>
      <Route path='/' element={<Layout />}>
        <Route index element={<Home />}></Route>
        <Route path='cartitas' element={<Characters />}></Route>
      </Route>

      <Route>

      </Route>

    </Routes>
  )
}


export const Layout = () => {
  return (
    <div>
      <Navegation></Navegation>
      
      <div>
        <Outlet></Outlet>
      </div>
    </div>
  )
}

