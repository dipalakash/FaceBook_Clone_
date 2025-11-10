import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { Heart, MessageCircle, Share2, Users } from "lucide-react";
import { FaEllipsisH } from "react-icons/fa";
import CommentSection from "./CommentSection";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Post.css";

const Post = ({ post, onPostUpdated, onPostDeleted }) => {
  const { user } = useAuth();
  const [showComments, setShowComments] = useState(false);
  const [isLiking, setIsLiking] = useState(false);
  const [showLikes, setShowLikes] = useState(false);
  const [likeUsers, setLikeUsers] = useState([]);
  const [loadingLikes, setLoadingLikes] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editContent, setEditContent] = useState(post.content);
  const [editMedia, setEditMedia] = useState(null);
  const [previewMedia, setPreviewMedia] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mediaArray, setMediaArray] = useState(
    Array.isArray(post.media) ? post.media : [post.media]
  );
  const navigate = useNavigate();

  useEffect(() => {
    if (!showLikes) return;

    const fetchLikes = async () => {
      setLoadingLikes(true);
      try {
        const res = await axios.get(
          `http://localhost:5000/api/posts/${post._id}/likes`
        );
        setLikeUsers(res.data);
      } catch (err) {
        console.error("Failed to fetch likes:", err);
      } finally {
        setLoadingLikes(false);
      }
    };

    fetchLikes();
  }, [showLikes, post._id]);

  const sliderSettings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    afterChange: (index) => setCurrentSlide(index),
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const hasLiked = user && post.likes.includes(user._id);

  const formatProfilePicture = (picturePath) => {
    if (!picturePath) return "/placeholder.svg?height=40&width=40";
    return picturePath.startsWith("http")
      ? picturePath
      : `http://localhost:5000${picturePath}`;
  };

  const handleLike = async () => {
    if (isLiking || !user) return;
    setIsLiking(true);
    try {
      const res = await axios.put(
        `http://localhost:5000/api/posts/${post._id}/like`
      );
      onPostUpdated(res.data);
    } catch (error) {
      console.error("Error liking post:", error);
    } finally {
      setIsLiking(false);
    }
  };

  // const handleDeletePost = async () => {
  //   if (!window.confirm("Are you sure you want to delete this post?")) return;
  //   try {
  //     await axios.delete(`http://localhost:5000/api/posts/${post._id}`);
  //     if (typeof onPostDeleted === "function") {
  //       onPostDeleted(post._id);
  //     }
  //   } catch (err) {
  //     console.error("Failed to delete post:", err);
  //   }
  // };

  const handleDeletePost = async () => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      // ✅ Soft delete: call backend to set active_flag = false
      const res = await axios.delete(
        `http://localhost:5000/api/posts/${post._id}`
      );

      if (res.status === 200 && typeof onPostDeleted === "function") {
        onPostDeleted(post._id); // Remove from UI
      }
    } catch (err) {
      console.error("Failed to soft delete post:", err);
      alert("Error deleting post.");
    }
  };

  const handleDeleteImage = async () => {
    if (!window.confirm("Are you sure you want to delete this image?")) return;
    const imageUrlToDelete = mediaArray[currentSlide];
    try {
      const res = await axios.delete(
        `http://localhost:5000/api/posts/${post._id}/media`,
        {
          data: { imageUrl: imageUrlToDelete },
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const updatedMedia = res.data.updatedMedia;
      setMediaArray(updatedMedia);
      onPostUpdated({ ...post, media: updatedMedia });

      if (currentSlide >= updatedMedia.length) {
        setCurrentSlide(Math.max(0, updatedMedia.length - 1));
      }

      if (updatedMedia.length === 0) {
        handleDeletePost();
      }
    } catch (error) {
      console.error("Error removing image:", error);
    }
  };

  const handleSavePost = async () => {
    try {
      const res = await axios.post(
        `http://localhost:5000/api/posts/${post._id}/save`,
        {}
      );
      alert(res.data.message); // "Post saved"
      setShowMenu(false);
    } catch (err) {
      if (err.response && err.response.status === 400) {
        // Post already saved
        alert("Image or video already saved.");
      } else {
        alert("Error saving post.");
        console.error("Error saving post:", err);
      }
    }
  };

  const isMyPost = user?._id === post.user._id;

  return (
    <div className="post">
      {/* <div className="post-header">
        <img
          src={formatProfilePicture(post.user.profilePicture)}
          alt={post.user.firstName || "User"}
          className="user-avatar hover-effect"
          onClick={() => navigate("/userprofile/" + post.user._id)}
        />
        <div className="post-user-info">
          <h4>{post.user.firstName}{post.user.lastName}</h4>
          <p className="post-time">{formatDate(post.createdAt)}</p>
        </div>

        {user && (
          <div className="post-options">
            <button className="post-menu-icon" onClick={() => setShowMenu(!showMenu)}>
              <FaEllipsisH />
            </button>
            {showMenu && (
              <div className="post-dropdown">
                {isMyPost ? (
                  <>
                    <button onClick={() => { setShowEditModal(true); setShowMenu(false); }}>
                      Edit Post
                    </button>
                    <button onClick={handleDeletePost}>Delete Post</button>
                    {mediaArray.length > 1 && (
                      <button onClick={handleDeleteImage}>Delete This Image</button>
                    )}
                  </>
                ) : (
                  <button onClick={handleSavePost}>Save Post</button>
                )}
              </div>
            )}
          </div>
        )}
      </div> */}
      {/* <div className="post-header">
        <img
          src={formatProfilePicture(post.user.profilePicture)}
          alt={post.user.firstName || "User"}
          className="user-avatar hover-effect"
          // onClick={() =>
          //   navigate(
          //     post.user._id === user?._id
          //       ? "/userprofile"
          //       : `/otheruserprofile/${post.user._id}`
          //   )
          // }
          onClick={() =>
            navigate(
              post.user._id === user?._id
                ? "/userprofile"
                : `/otheruserprofile/${post.user._id}`
            )
          }
          style={{ cursor: "pointer" }}
        />
        <div className="post-user-info">
          <h4
            onClick={() =>
              navigate(
                post.user._id === user?._id
                  ? "/userprofile"
                  : `//${post.user._id}`
              )
            }
            style={{ cursor: "pointer" }}
          >
            {post.user.firstName} {post.user.lastName}
          </h4>
          <p className="post-time">{formatDate(post.createdAt)}</p>
        </div>

        {user && (
          <div className="post-options">
            <button
              className="post-menu-icon"
              onClick={() => setShowMenu(!showMenu)}
            >
              <FaEllipsisH />
            </button>
            {showMenu && (
              <div className="post-dropdown">
                {isMyPost ? (
                  <>
                    <button
                      onClick={() => {
                        setShowEditModal(true);
                        setShowMenu(false);
                      }}
                    >
                      Edit Post
                    </button>
                    <button onClick={handleDeletePost}>Delete Post</button>
                    {mediaArray.length > 1 && (
                      <button onClick={handleDeleteImage}>
                        Delete This Image
                      </button>
                    )}
                  </>
                ) : (
                  <button onClick={handleSavePost}>Save Post</button>
                )}
              </div>
            )}
          </div>
        )}
      </div> */}
      <div className="post-header">
        <img
          src={formatProfilePicture(post.user.profilePicture)}
          alt={post.user.firstName || "User"}
          className="user-avatar hover-effect"
          onClick={() =>
            navigate(
              post.user._id === user?._id
                ? `/userprofile/${user?._id}`
                : `/otheruserprofile/${post.user._id}`
            )
          }
          style={{ cursor: "pointer" }}
        />

        <div className="post-user-info">
          <h4
            onClick={() =>
              navigate(
                post.user._id === user?._id
                  ? `/userprofile/${user?._id}`
                  : `/otheruserprofile/${post.user._id}`
              )
            }
            style={{ cursor: "pointer" }}
          >
            {post.user.firstName} {post.user.lastName}
          </h4>
          <p className="post-time">{formatDate(post.createdAt)}</p>
        </div>

        {user && (
          <div className="post-options">
            <button
              className="post-menu-icon"
              onClick={() => setShowMenu(!showMenu)}
            >
              <FaEllipsisH />
            </button>
            {showMenu && (
              <div className="post-dropdown">
                {isMyPost ? (
                  <>
                    <button
                      onClick={() => {
                        setShowEditModal(true);
                        setShowMenu(false);
                      }}
                    >
                      Edit Post
                    </button>
                    <button onClick={handleDeletePost}>Delete Post</button>
                    {mediaArray.length > 1 && (
                      <button onClick={handleDeleteImage}>
                        Delete This Image
                      </button>
                    )}
                  </>
                ) : (
                  <button onClick={handleSavePost}>Save Post</button>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="post-content">
        <p>{post.content}</p>
        {mediaArray.length > 0 && (
          <div className="post-media">
            <Slider {...sliderSettings}>
              {mediaArray.map((mediaUrl, index) => (
                <div key={index}>
                  {mediaUrl.endsWith(".mp4") ? (
                    <video
                      src={`http://localhost:5000${mediaUrl}`}
                      controls
                      className="post-video"
                    />
                  ) : (
                    <img
                      src={`http://localhost:5000${mediaUrl}`}
                      alt={`Media ${index}`}
                      className="post-image"
                    />
                  )}
                </div>
              ))}
            </Slider>
          </div>
        )}
      </div>

      <div className="post-stats">
        <span className="likes-count" onClick={() => setShowLikes(!showLikes)}>
          {post.likes.length} likes
        </span>
        <span>{post.comments.length} comments</span>
      </div>

      <div className="post-actions">
        <button
          className={`post-action-button ${hasLiked ? "liked" : ""}`}
          onClick={handleLike}
        >
          <Heart size={20} /> <span>Like</span>
        </button>
        <button
          className="post-action-button"
          onClick={() => setShowComments(!showComments)}
        >
          <MessageCircle size={20} /> <span>Comment</span>
        </button>
        <button
          className="post-action-button"
          onClick={() => alert("Share logic here")}
        >
          <Share2 size={20} /> <span>Share</span>
        </button>
      </div>

      {showComments && (
        <CommentSection
          postId={post._id}
          comments={post.comments}
          onPostUpdated={onPostUpdated}
        />
      )}

      {showLikes && (
        <div className="likes-modal">
          <div className="likes-modal-content">
            <div className="likes-modal-header">
              <h4>
                <Users size={16} /> People who liked this post
              </h4>
              <button
                className="close-modal"
                onClick={() => setShowLikes(false)}
              >
                ×
              </button>
            </div>
            <div className="likes-modal-body">
              {loadingLikes ? (
                <p>Loading...</p>
              ) : likeUsers.length === 0 ? (
                <p>No likes yet</p>
              ) : (
                <ul className="likes-list">
                  {likeUsers.map((likeUser) => (
                    <li key={likeUser._id} className="like-user">
                      <img
                        src={formatProfilePicture(likeUser.profilePicture)}
                        alt={likeUser.firstName}
                        className="like-user-avatar"
                      />
                      <span>
                        {likeUser.firstName} {likeUser.lastName}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Post;
