import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";

import Activity1 from "./assets/activities/Activity1/App";
import Activity2 from "./assets/activities/Activity2/App";
import Activity3 from "./assets/activities/Activity3/App";
import Activity4 from "./assets/activities/Activity4/App";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/activity1" element={<Activity1 />} />
      <Route path="/activity2" element={<Activity2 />} />
      <Route path="/activity3" element={<Activity3 />} />
      <Route path="/activity4" element={<Activity4 />} />
    </Routes>
  );
}

export default App;