import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./GroupCreate.css";

const GroupCreate = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [suggestedFriends, setSuggestedFriends] = useState([]);
  const [invitedFriends, setInvitedFriends] = useState([]);
  const [groupName, setGroupName] = useState("");
  const [privacy, setPrivacy] = useState("Public");
  const [createdGroup, setCreatedGroup] = useState(null);

  useEffect(() => {
    const fetchFriends = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/users/${user._id}/friends`
        );
        setSuggestedFriends(res.data.friends);
      } catch (err) {
        console.error("Error fetching friends:", err);
      }
    };
    fetchFriends();
  }, [user]);

  const handleInvite = (friend) => {
    if (!invitedFriends.find((f) => f._id === friend._id)) {
      setInvitedFriends([...invitedFriends, friend]);
    }
  };

  const handleCreateGroup = async () => {
    if (!groupName.trim()) {
      alert("Please enter a group name");
      return;
    }
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:5000/api/groups",
        {
          name: groupName,
          privacy,
          invitedFriends: invitedFriends.map((f) => f._id),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCreatedGroup(res.data);
      setGroupName("");
      setInvitedFriends([]);
    } catch (err) {
      console.error("Error creating group:", err);
    }
  };

  if (createdGroup) {
    return (
      // <div className="success-container">
      //   <div className="success-icon">✅</div>
      //   <h3>Group "{createdGroup.name}" Created!</h3>
      //   <p>Privacy: {createdGroup.privacy}</p>
      //   <p>Members: {createdGroup.members?.length || 0}</p>
      //   <button onClick={() => navigate(`/groups/${createdGroup._id}`)}>
      //     View Group
      //   </button>
      // </div>
      <div className="success-container">
        <div className="success-card">
          <div className="success-icon">✅</div>
          <h3 className="success-title">
            Group "{createdGroup.name}" Created!
          </h3>
          <p className="success-text">Privacy: {createdGroup.privacy}</p>
          <p className="success-text">
            Members: {createdGroup.members?.length || 0}
          </p>
          <button
            className="success-button"
            onClick={() => navigate(`/groups/${createdGroup._id}`)}
          >
            View Group
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="group-container">
      <div className="left-panel">
        <h2>Create group</h2>
        <div className="admin-info">
          {/* <img
            src={`http://localhost:5000${user.profilePicture}`}
            alt={`${user.firstName} ${user.lastName}`}
            className="avatar"
          /> */}
          <img
  src={
    user.profilePicture
      ? user.profilePicture.startsWith("http")
        ? user.profilePicture
        : `http://localhost:5000${user.profilePicture.startsWith("/") ? "" : "/"}${user.profilePicture}`
      : "/default-avatar.png"
  }
  alt={`${user.firstName} ${user.lastName}`}
  className="avatar"
/>

          <div>
            <p className="admin-name">
              {user.firstName} {user.lastName}
            </p>
            <p className="admin-role">Admin</p>
          </div>
        </div>

        <label>Group name</label>
        <input
          type="text"
          placeholder="Group name"
          value={groupName}
          onChange={(e) => setGroupName(e.target.value)}
        />

        <label>Choose privacy</label>
        <select value={privacy} onChange={(e) => setPrivacy(e.target.value)}>
          <option value="Public">Public</option>
          <option value="Private">Private</option>
        </select>

        <label>Invite friends (optional)</label>
        <div className="suggested">
          {suggestedFriends.map((friend) => (
            <button
              key={friend._id}
              type="button"
              onClick={() => handleInvite(friend)}
              className="friend-btn"
            >
              {friend.firstName} {friend.lastName}
            </button>
          ))}
        </div>

        {invitedFriends.length > 0 && (
          <div className="invited-list">
            <strong>Invited:</strong>
            {invitedFriends.map((f) => (
              <span key={f._id} className="invited-name">
                {f.firstName} {f.lastName}
              </span>
            ))}
          </div>
        )}

        <button className="create-btn" onClick={handleCreateGroup}>
          Create
        </button>
      </div>

      <div className="right-panel">
        <p className="preview-title">Desktop preview</p>
        <div className="preview-card">
          <img
            src="https://www.postplanner.com/hs-fs/hubfs/how-to-create-a-facebook-group-2020-12.png?width=2256&name=how-to-create-a-facebook-group-2020-12.png"
            alt="Group Cover"
            className="cover-photo"
          />
          <div className="preview-content">
            <h3>{groupName || "Group name"}</h3>
            <p>
              {privacy} · {1 + invitedFriends.length} member
            </p>
            <div className="tabs">
              <span>About</span>
              <span>Posts</span>
              <span>Members</span>
              <span>Events</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroupCreate;
