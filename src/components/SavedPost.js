import React, { useEffect, useState } from "react";
import axios from "axios";
import Post from "../components/Post"; // adjust path if needed
import { useAuth } from "../context/AuthContext";
import "./SavedPost.css";

const SavedPosts = () => {
  const { token } = useAuth();
  const [savedPosts, setSavedPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSavedPosts = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/users/me/saved-posts",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        console.log("Saved posts from backend:", res.data);
        setSavedPosts(res.data);
      } catch (err) {
        console.error("Failed to fetch saved posts:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSavedPosts();
  }, [token]);

  const handlePostUpdate = (updatedPost) => {
    setSavedPosts((prevPosts) =>
      prevPosts.map((post) =>
        post._id === updatedPost._id ? updatedPost : post
      )
    );
  };

  const handlePostDelete = (deletedId) => {
    setSavedPosts((prevPosts) =>
      prevPosts.filter((post) => post._id !== deletedId)
    );
  };

  return (
    // <div className="saved-posts-page">
    //   <h2 className="text-xl font-semibold mb-4">Saved Posts</h2>
    //   {loading ? (
    //     <p>Loading saved posts...</p>
    //   ) : savedPosts.length === 0 ? (
    //     <p>No saved posts yet.</p>
    //   ) : (
    //     savedPosts.map((post) => (
    //       <Post
    //         key={post._id}
    //         post={post}
    //         onPostUpdated={handlePostUpdate}
    //         onPostDeleted={handlePostDelete}
    //       />
    //     ))
    //   )}
    // </div>
    <div className="saved-posts-page p-4 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Saved Posts</h2>
      {loading ? (
        <p className="text-gray-600 text-center">Loading saved posts...</p>
      ) : savedPosts.length === 0 ? (
        <p className="text-gray-500 text-center">
          You haven’t saved any posts yet.
        </p>
      ) : (
        savedPosts.map((post) => (
          <Post
            key={post._id}
            post={post}
            onPostUpdated={handlePostUpdate}
            onPostDeleted={handlePostDelete}
          />
        ))
      )}
    </div>
  );
};

export default SavedPosts;
