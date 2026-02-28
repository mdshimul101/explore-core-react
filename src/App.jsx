import { Suspense } from "react";
import "./App.css";
import Users from "./components/Users";
import Countries from "./components/Countries/Countries";

const fetchUsers = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  return response.json();
};

const countriesPromise = fetch(
  `https://openapi.programming-hero.com/api/all`,
).then((response) => response.json());

function App() {
  const usersData = fetchUsers();

  return (
    <>
      <div className="App card">
        <Suspense fallback={<p>Loading...</p>}>
          <Countries countriesPromise={countriesPromise} />
        </Suspense>
        <Suspense fallback={<p>Loading...</p>}>
          <Users usersData={usersData} />
        </Suspense>
      </div>
    </>
  );
}

export default App;
