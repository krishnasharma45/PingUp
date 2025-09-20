import React from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";

// Import your pages and components
import Login from "./pages/Login";
import Layout from "./pages/Layout";
import Feed from "./pages/Feed";
import Messages from "./pages/Messages";
import ChatBox from "./pages/ChatBox";
import Connections from "./pages/Connections";
import Discover from "./pages/Discover";
import Profile from "./pages/Profile";
import CreatePost from "./pages/CreatePost";
import Loading from "./components/Loading";
import { Toaster } from "react-hot-toast";

const App = () => {
  // Use isLoaded and isSignedIn for more reliable auth state
  const { isLoaded, isSignedIn } = useUser();
  // const { gerToken } = useAuth;

  if (!isLoaded) {
    return <Loading />;
  }

  return (
    <>
      <Toaster />
      <Routes>
        {isSignedIn ? (
          // --- Routes for SIGNED-IN users ---
          <Route path="/" element={<Layout />}>
            <Route index element={<Feed />} />
            <Route path="messages" element={<Messages />} />
            <Route path="messages/:userId" element={<ChatBox />} />
            <Route path="connections" element={<Connections />} />
            <Route path="discover" element={<Discover />} />
            <Route path="profile" element={<Profile />} />
            <Route path="profile/:profileId" element={<Profile />} />
            <Route path="create-post" element={<CreatePost />} />
            {/* Redirect any unknown paths back to the home feed */}
            <Route path="*" element={<Navigate to="/" />} />
          </Route>
        ) : (
          // --- Routes for SIGNED-OUT users ---
          <>
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </>
        )}
      </Routes>
    </>
  );
};

export default App;
