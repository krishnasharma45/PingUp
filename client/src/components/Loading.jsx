import React from "react";

const Loading = ({ height = "100vh" }) => {
  return (
    <div style={{ height }} className="flex w-full items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-purple-500 border-t-transparent"></div>
    </div>
  );
};

export default Loading;
