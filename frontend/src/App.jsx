
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Home";
import SignIn from "./signin";
import SignUp from "./signup";
import Dashboard from "./Dashboard";
import Posts from "./Posts";
import CreatePost from "./CreatePost";
import PostView from "./PostView";
import UserProfile from "./UserProfile";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/post/:id" element={<PostView />} />
          <Route path="/profile/:username" element={<UserProfile />} />
          <Route path="/profile" element={<UserProfile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
