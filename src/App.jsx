import './App.css'

import About from './pages/About'
import Home from './pages/Home'
import Product from "./pages/Product"

import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom'
import RootLayout from './layout/RootLayout'
import Login from './pages/Login'
import ContactLayout from './layout/ContactLayout'
import Info from './Components/Info'
import Form from './Components/Form'
import NotFound from './pages/NotFound'
import UserLayout from './layout/UserLayout'
import Users from './pages/Users'
import { userLoader, useSingleLoader } from './utils/userLoader'
import User from './Components/User'
import ErrorPage from './Components/ErrorPage'

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path='product' element={<Product />} />
        <Route path='about' element={<About />} />
        <Route path='contact' element={<ContactLayout />}>
          <Route path='info' element={<Info />} />
          <Route path='form' element={<Form />} />
        </Route>
        <Route path='login' element={<Login />} />
        <Route path='*' element={<NotFound />} />
        <Route path='users' element={<UserLayout />} errorElement={<ErrorPage />}>
          <Route index element={<Users />} loader={userLoader} />
          <Route path=':id' element={<User />} loader={useSingleLoader} />
        </Route>

      </Route>
    )
  )
  return (
    <RouterProvider router={router}></RouterProvider>
  )
}

export default App
