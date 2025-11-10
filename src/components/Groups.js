

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // ✅ to check if user is createdBy
import "./Groups.css";

export default function GroupsPage() {
  const [groups, setGroups] = useState([]);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    fetchGroups();
  }, []);

  const fetchGroups = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/groups", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setGroups(res.data);
    } catch (err) {
      console.error(err);
    }
  };


const handleDelete = async (groupId) => {
  if (window.confirm("Are you sure you want to delete this group?")) {
    try {
      await axios.delete(`http://localhost:5000/api/groups/${groupId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      // Update UI without refresh
      setGroups((prev) => prev.filter((g) => g._id !== groupId));
    } catch (err) {
      console.error("Delete failed:", err.response?.data || err.message);
      alert("Failed to delete group");
    }
  }
};

  return (
    <div className="groups-container">
      {/* LEFT SIDEBAR */}
      <div className="groups-left">
        <h2>Groups</h2>
        <input type="text" placeholder="Search groups" className="search-box" />
        <ul className="menu-list">
          <li>📜 Your feed</li>
          <li>🔍 Discover</li>
          <li>👥 Your groups</li>
        </ul>
        <button
          className="create-btn"
          onClick={() => navigate("/create-group")}
        >
          + Create New Group
        </button>
      </div>

      {/* RIGHT PANEL */}
      <div className="groups-right">
        <h3>All groups you've joined ({groups.length})</h3>
        {groups.length > 0 ? (
          <div className="group-grid">
            {groups.map((group) => (
              <div key={group._id} className="group-card">
                <h4>{group.name}</h4>
                <p>{group.members.length} members</p>
                <div className="card-actions">
                  <button
                    className="view-btn"
                    onClick={() => navigate(`/groups/${group._id}`)}
                  >
                    View group
                  </button>
                  
                  {(group.createdBy === user._id ||
                    group.createdBy?._id === user._id) && (
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(group._id)}
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>You haven't joined any groups yet.</p>
        )}
      </div>
    </div>
  );
}
