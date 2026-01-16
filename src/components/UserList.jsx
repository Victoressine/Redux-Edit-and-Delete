import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addUser, editUser, deleteUser } from "../features/users/usersSlice";
import "./UserList.css";

const UserList = () => {
  const users = useSelector((state) => state.users.users);
  const dispatch = useDispatch();

  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");

  const handleAdd = () => {
    if (newName.trim() !== "") {
      dispatch(addUser({ name: newName }));
      setNewName("");
    }
  };

  const handleEdit = (user) => {
    setEditingId(user.id);
    setEditingName(user.name);
  };

  const handleSave = (id) => {
    dispatch(editUser({ id, name: editingName }));
    setEditingId(null);
    setEditingName("");
  };

  return (
    <div className="user-list-container">
      <div className="add-user">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Enter name"
        />
        <button onClick={handleAdd}>Add User</button>
      </div>

      <ul className="user-list">
        {users.map((user) => (
          <li key={user.id} className="user-item">
            {editingId === user.id ? (
              <>
                <input
                  type="text"
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                />
                <button onClick={() => handleSave(user.id)}>Save</button>
              </>
            ) : (
              <>
                <span>{user.name}</span>
                <button onClick={() => handleEdit(user)}>Edit</button>
                <button onClick={() => dispatch(deleteUser(user.id))}>
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
