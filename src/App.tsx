import { useEffect, useState } from "react";
import "./App.css";
import Usercard from "./components/Usercard";
import axios from "axios";
import type { Users } from "./types/User.types";
interface AppProps {
  title: string;
}

const App: React.FC<AppProps> = ({ title }) => {
  const [users, setUsers] = useState<Users[]>([]);

  const getUsers = async () => {
    try {
      const response = await axios.get(`https://randomuser.me/api/?results=10`);
      setUsers(response.data.results);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <>
      <div className="container">
        <div>{title}</div>
        <div className="d-flex justify-content-center  align-items-center flex-wrap">
          {users?.map((user) => (
            <Usercard user={user} />
          ))}
        </div>
      </div>
    </>
  );
};

export default App;
