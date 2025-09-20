import React, { useState } from "react";
import { BadgeCheck, Heart, MessageCircle, Share2 } from "lucide-react";
import moment from "moment";
import { dummyUserData } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const PostCard = ({ post }) => {
  const postWithHashtags = post.content.replace(
    /#\w+/g,
    '<span class="text-indigo-600">$&</span>'
  );
  const [likes, setLikes] = useState(post.likes_count);
  const currentUser = dummyUserData;
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow p-4 space-y-4 w-full max-w-2xl">
      {/* user info */}
      <div
        onClick={() => navigate(`/profile/${post.user._id}`)}
        className="inline-flex items-center gap-3 cursor-pointer"
      >
        <img
          src={post.user.profile_picture}
          alt={`${post.user.full_name}'s profile`}
          className="w-10 h-10 rounded-full shadow"
        />
        <div>
          <div className="flex items-center gap-1">
            <span className="font-bold">{post.user.full_name}</span>
            <BadgeCheck className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-gray-500 text-sm">
            @{post.user.username} • {moment(post.createdAt).fromNow()}
          </div>
        </div>
      </div>

      {/* content */}
      {post.content && (
        <div
          className="text-gray-800 text-sm whitespace-pre-line"
          dangerouslySetInnerHTML={{ __html: postWithHashtags }}
        />
      )}

      {/* images (with safety check) */}
      {post.image_urls && post.image_urls.length > 0 && (
        <div className="grid grid-cols-2 gap-2">
          {post.image_urls.map((img, index) => (
            <img
              src={img}
              key={index}
              className={`w-full h-48 object-cover rounded-lg ${
                post.image_urls.length === 1 ? "col-span-2 h-auto" : ""
              }`}
              alt={`Post image ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-4 text-gray-600 text-sm pt-2 border-t border-gray-300">
        <div className="flex items-center gap-1 cursor-pointer">
          <Heart
            className={`w-4 h-4 transition-colors ${
              // Check if the current user's ID is in the likes array
              likes.includes(currentUser?._id)
                ? "text-red-500 fill-red-500"
                : "hover:text-red-500"
            }`}
            // Pass the post ID to the handleLike function
            onClick={() => handleLike(post._id)}
          />
          <span>{likes.length}</span>
        </div>
        <div className="flex items-center gap-1">
          <MessageCircle className="w-4 h-4" />
          <span>{post.comments?.length || 0}</span> {/* Example for comments */}
        </div>
        <div className="flex items-center gap-1">
          <Share2 className="w-4 h-4" />
          <span>{post.shares?.length || 0}</span> {/* Example for shares */}
        </div>
      </div>
    </div>
  );
};

export default PostCard;
