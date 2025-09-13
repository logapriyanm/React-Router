import { NavLink, useNavigate } from "react-router-dom"

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <div className='p-2 flex justify-around items-center bg-gray-100 border border-gray-500'>
      <div className='font-bold text-2xl font-serif'>Loki</div>
      <ul className='p-1 '>
        <NavLink to="/"><li className='inline-flex p-2 '>Home</li></NavLink>
        <NavLink to="/product"><li className='inline-flex p-2 '>Product</li></NavLink>
        <NavLink to="/about"><li className='inline-flex p-2 '>About</li></NavLink>
        <NavLink to="/contact"><li className='inline-flex p-2 '>Contact</li></NavLink>
        <NavLink to="/users"><li className='inline-flex p-2 '>Users</li></NavLink>
      </ul>
      <button onClick={()=>navigate("/login",{replace:true})} className='bg-gray-700 px-2 py-1 outline-0 rounded-full text-base text-white cursor-pointer '>Login</button>
    </div>
  )
}

export default Navbar
