import { Link, useLoaderData } from "react-router-dom";

const Users = () => {
  const users = useLoaderData();

  return (
    <div className="container">
      <div className="">
        {users.map((user) => {
            return (
            <Link to={user.id.toString()} key={user.id}>
            <div  className="mb-5 border-b-2 p-3">
          <h1>{user.name}</h1>
          <p>{user.email}</p>
        </div>
   </Link>
           );
})}
      </div>
    </div>
  );
};

export default Users;
