import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

function Dashboard() {
  const logedInUser = useSelector((state) => state.user.userInfo);
  const [user, setUser] = useState(null);
  useEffect(() => {
    if (!logedInUser) {
      axios.get("/data/login.json").then((response) => {
        setUser(response.data.customer[0]);
      });
    }
  }, [logedInUser]);
  return (
    <>
      <h2>welcome {logedInUser?.name || user?.name}</h2>
      <h3>{logedInUser?.email || user?.email}</h3>
      <h4>{logedInUser?.mobile || user?.mobile}</h4>
    </>
  );
}
export default Dashboard;
