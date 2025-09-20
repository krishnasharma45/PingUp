import React, { useState, useEffect } from "react";
import { dummyStoriesData } from "../assets/assets";
import { Plus } from "lucide-react";
import moment from "moment";
import StoryModal from "./StoryModal";
import StoryViewer from "./StoryViewer";

const StoriesBar = () => {
  const [stories, setStories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [viewStory, setViewStory] = useState(null);

  const fetchStories = () => {
    setStories(dummyStoriesData);
  };

  useEffect(() => {
    fetchStories();
  }, []);

  return (
    <>
      <div className="w-full sm:w-[calc(100vw-240px)] lg:max-w-2xl overflow-x-auto px-4 no-scrollbar">
        <div className="flex gap-4 pb-5">
          <div
            onClick={() => setShowModal(true)}
            className="rounded-lg shadow-sm shrink-0 w-28 max-h-40 aspect-[3/4] cursor-pointer hover:shadow-lg transition-all duration-200 border-2 border-dashed border-indigo-300 bg-gradient-to-b from-indigo-50 to-white"
          >
            <div className="h-full flex flex-col items-center justify-center p-4">
              <div className="size-10 bg-indigo-500 rounded-full flex items-center justify-center mb-3">
                <Plus className="w-5 h-5 text-white" />
              </div>
              <p className="text-sm font-medium text-slate-700 text-center">
                Create Story
              </p>
            </div>
          </div>

          {stories.map((story, index) => (
            <div
              onClick={() => setViewStory(story)}
              key={index}
              className="relative rounded-lg shadow shrink-0 w-28 max-h-40 aspect-[3/4] cursor-pointer hover:shadow-lg transition-all duration-200 bg-gradient-to-b from-indigo-500 to-purple-600 hover:from-indigo-700 hover:to-purple-800 active:scale-95 overflow-hidden"
            >
              {story.media_type !== "text" && (
                <div className="absolute inset-0 rounded-lg bg-black">
                  {story.media_type === "image" ? (
                    <img
                      src={story.media_url}
                      alt=""
                      className="h-full w-full object-cover hover:scale-110 transition duration-500 opacity-70 hover:opacity-80"
                    />
                  ) : (
                    <video
                      src={story.media_url}
                      className="h-full w-full object-cover hover:scale-110 transition duration-500 opacity-70 hover:opacity-80"
                      autoPlay
                      muted
                      loop
                      playsInline
                      controls={false}
                    />
                  )}
                </div>
              )}

              <img
                src={story.user.profile_picture}
                alt="Story"
                className="absolute size-8 top-3 left-3 z-10 rounded-full ring ring-gray-100 shadow"
              />
              <p className="absolute top-16 left-3 text-white/60 text-sm truncate max-w-24">
                {story.content}
              </p>

              <div className="absolute bottom-2 right-2 text-right">
                <p className="text-white text-xs font-medium truncate">
                  {story.user.username}
                </p>
                <p className="text-white/80 text-[10px]">
                  {moment(story.createdAt).fromNow()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {showModal && (
        <StoryModal setShowModal={setShowModal} fetchStories={fetchStories} />
      )}
      {viewStory && (
        <StoryViewer viewStory={viewStory} setViewStory={setViewStory} />
      )}
    </>
  );
};

export default StoriesBar;
