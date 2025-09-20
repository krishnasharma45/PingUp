import React, { useEffect, useState } from "react";
import { dummyPostsData, assets } from "../assets/assets";
import Loading from "../components/Loading";
import StoriesBar from "../components/StoriesBar";
import PostCard from "../components/PostCard";
import StoryViewer from "../components/StoryViewer";
import RecentMessages from "../components/RecentMessages";

const Feed = () => {
  const [feeds, setfeeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [storyToView, setStoryToView] = useState(null);

  const fetchfeeds = async () => {
    setfeeds(dummyPostsData);
    setLoading(false);
  };

  useEffect(() => {
    fetchfeeds();
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <>
      <div className="flex h-full items-start justify-center overflow-y-scroll no-scrollbar py-10 xl:gap-8 xl:pr-5">
        <div className="flex">
          <div>
            <StoriesBar setStoryToView={setStoryToView} />
            <div className="p-6 space-y-6">
              {feeds.map((post) => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
          </div>

          <div className="max-xl:hidden sticky top-0">
            <div className="max-w-xs bg-white text-xs p-4 rounded-md inline-flex flex-col gap-2 shadow">
              <h3 className="text-slate-800 font-semibold">Sponsored</h3>
              <img
                src={assets.sponsored_img}
                className="w-75 h-50 rounded-md"
                alt=""
              />
              <p className="text-slate-600">Email marketing</p>
              <p className="text-slate-400">
                Supercharge your marketing with a powerful, easy-to-use platform
                built for results.
              </p>
            </div>
            <RecentMessages />
          </div>
        </div>
      </div>
      {storyToView && (
        <StoryViewer viewStory={storyToView} setViewStory={setStoryToView} />
      )}
    </>
  );
};

export default Feed;
