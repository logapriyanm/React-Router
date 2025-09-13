import { Outlet } from "react-router-dom"


const UserLayout = () => {
  return (
    <div className="container">
      <h1 className="font-bold text-2xl">List of Users</h1>
      <Outlet/>
    </div>
  )
}

export default UserLayout
