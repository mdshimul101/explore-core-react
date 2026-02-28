import { use } from "react";
import User from "./User";

export default function Users({ usersData }) {
  const users = use(usersData);
  return (
    <>
      <div>
        <h2>Total Users : {users.length} </h2>
        {
          users.map(user => <User key={user.id} user={user}></User>)
        }
        
      </div>
    </>
  );
}
