export default function User({ user }) {
  const { name, email } = user;

  return (
    <>
      <div className="user-card">
        <h5>User Name : {name}</h5>
        <p>User Email : {email}</p>
        <p>This is the user page.</p>
      </div>
    </>
  );
}
