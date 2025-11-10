"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./MyFriends.css"; // optional custom styles

const New_Friends = () => {
  const { user } = useAuth();
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFriends = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/users/me");
        console.log("result  ", res.data.friends);
        if (res.data && res.data.friends) {
          setFriends(res.data.friends);
        }
      } catch (error) {
        console.error("Failed to fetch friends", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFriends();
  }, []);

  const formatProfilePicture = (picturePath) => {
    if (!picturePath) return "/placeholder.svg?height=40&width=40";
    return picturePath.startsWith("http")
      ? picturePath
      : `http://localhost:5000${picturePath}`;
  };

  return (
    <div className="my-friends-container">
      <h2>My Friends</h2>
      {loading ? (
        <p>Loading friends...</p>
      ) : friends.length === 0 ? (
        <p>You haven't added any friends yet.</p>
      ) : (
        <ul className="friends-list">
          {friends.map((friend) => (
            <li
              key={friend._id}
              className="friend-card"
              onClick={() => navigate(`/userprofile/${friend._id}`)}
            >
              <img
                src={formatProfilePicture(friend.profilePicture)}
                alt={friend.firstName}
                className="friend-avatar"
              />
              <span>
                {friend.firstName} {friend.lastName}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default New_Friends;
