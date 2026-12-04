import { Routes, Route } from "react-router-dom";

import Landing from "./Pages/Landing";
import Signin from "./Pages/Signin";
import Signup from "./Pages/Signup";
import Overview from "./Pages/Overview";
import Profile from "./Pages/Profile";
import Security from "./Pages/Security";
import Notification from "./Pages/Notification";
import HelpSupport from "./Pages/HelpSupport";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Overview />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/security" element={<Security />} />
      <Route path="/notifications" element={<Notification />} />
      <Route path="/help-support" element={<HelpSupport />} />
    </Routes>
  );
}

export default App;