"use client";

import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import CreatePost from "../components/CreatePost";
import Post from "../components/Post";
import "./OtherUserProfile.css";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const OtherUserProfile = () => {
  const [posts, setPosts] = useState([]);
  const [profileUser, setProfileUser] = useState(null);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [error, setError] = useState("");
  const [isFriend, setIsFriend] = useState(false);

  const { id } = useParams();
  const { loading: authLoading, user } = useAuth();
  const navigate = useNavigate();

  const fetchData = useCallback(async () => {
    try {
      setLoadingPosts(true);

      const userRes = await axios.get(`http://localhost:5000/api/users/${id}`);
      setProfileUser(userRes.data);

      if (userRes.data.friends?.includes(user?._id)) {
        setIsFriend(true);
      }

      const postsRes = await axios.get(
        `http://localhost:5000/api/users/${id}/posts`
      );
      if (Array.isArray(postsRes.data)) {
        setPosts(postsRes.data);
      } else {
        setError("Error loading posts. Invalid data format.");
      }
    } catch (err) {
      console.error("Error fetching profile or posts:", err);
      setError("Error loading profile or posts.");
    } finally {
      setLoadingPosts(false);
    }
  }, [id, user?._id]);

  useEffect(() => {
    if (!authLoading) fetchData();
  }, [authLoading, fetchData]);

  const handleAddFriend = async () => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/users/${id}/add-friend`
      );
      console.log(res.data.message); // ✅ will show "Friend added successfully."
      alert(res.data.message);

      setIsFriend(true);
    } catch (err) {
      console.error("Error adding friend:", err);
    }
  };

  const addNewPost = (post) => {
    setPosts((prev) => [post, ...prev]);
  };

  const updatePost = (updatedPost) => {
    setPosts((prev) =>
      prev.map((p) => (p._id === updatedPost._id ? updatedPost : p))
    );
  };

  const handlePostDeleted = (postId) => {
    setPosts((prev) => prev.filter((p) => p._id !== postId));
  };

  const formatImage = (url) => {
    if (!url) return null;
    return url.startsWith("http") ? url : `http://localhost:5000${url}`;
  };

  return (
    <div className="home-container">
      {authLoading ? (
        <div className="loading">Checking login status...</div>
      ) : (
        <>
          {profileUser && (
            <div className="profile-header-container">
              <div className="cover-photo-wrapper">
                <img
                  src={
                    formatImage(profileUser.coverPhoto) ||
                    "https://www.to-hawaii.com/oahu/beaches/images/waimanalobeach/good_swimming_conditions.jpg"
                  }
                  alt="Cover"
                  className="cover-photo"
                />
                {user?._id === id && (
                  <button
                    className="edit-cover-btn"
                    onClick={() => navigate("/edit-profile")}
                  >
                    Edit Cover Photo
                  </button>
                )}
              </div>

              <div className="profile-header">
                <img
                  src={
                    formatImage(profileUser.profilePicture) ||
                    "/placeholder.svg"
                  }
                  alt="Profile"
                  className="profile-picture"
                />

                <div className="profile-name-section">
                  <div className="profile-name-row">
                    <h2 className="profile-name">
                      {profileUser.firstName} {profileUser.lastName}
                    </h2>

                    {user?._id === id ? (
                      <button
                        onClick={() => navigate("/edit-profile")}
                        className="edit-profile-button"
                      >
                        Edit Profile
                      </button>
                    ) : (
                      !isFriend && (
                        <button
                          onClick={handleAddFriend}
                          className="edit-profile-button"
                        >
                          Add Friend
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="feed">
            {user?._id === id && <CreatePost onPostCreated={addNewPost} />}

            {loadingPosts ? (
              <div className="loading">Loading posts...</div>
            ) : error ? (
              <div className="error-message">{error}</div>
            ) : posts.length === 0 ? (
              <div className="no-posts">
                No posts yet. Be the first to post!
              </div>
            ) : (
              posts.map((post) => (
                <Post
                  key={post._id}
                  post={post}
                  onPostUpdated={updatePost}
                  onPostDeleted={handlePostDeleted}
                />
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default OtherUserProfile;
