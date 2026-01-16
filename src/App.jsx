import React from "react";
import UserList from "./components/UserList.jsx";

const App = () => {
  return (
    <div>
      <h1 style={{ textAlign: "center", marginTop: "20px" }}>User Management</h1>
      <UserList />
    </div>
  );
};

export default App;
