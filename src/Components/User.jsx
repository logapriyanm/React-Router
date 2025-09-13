import { useLoaderData } from "react-router-dom"


const User = () => {
  const  userDetail = useLoaderData();
  return (
    <div>

   <p>   {userDetail.name}</p>
   <p>   {userDetail.email}</p>
   <p>   {userDetail.phone}</p>
    </div>
  )
}

export default User
