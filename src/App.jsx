import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Trainings from "./pages/Trainings";
import OurTeam from "./pages/OurTeam";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Login from "./Login";

import FrontendBasics from "./pages/courses/frontend-basics";
import FrontendAdvanced from "./pages/courses/frontend-advanced";
import JavascriptAdvanced from "./pages/courses/javascript-advanced";
import ReactDevelopment from "./pages/courses/react-development";
import BackendNet from "./pages/courses/backend-net";
import KidsProgramming from "./pages/courses/kids-programming";

import GenerateCode from "./pages/GenerateCode";
import AdminLogin from "./pages/AdminLogin";
import AdminPage from "./pages/AdminPage";

function App() {
  const [newCourses, setNewCourses] = useState([]);

  return (
 <Routes>
  <Route element={<Layout />}>
    <Route path="/" element={<Home />} />
    <Route path="/aboutus" element={<AboutUs />} />
    <Route path="/trainings" element={<Trainings newCourses={newCourses} />} />
    <Route path="/ourteam" element={<OurTeam />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/generate-code" element={<GenerateCode />} />
  </Route>
  <Route path="/courses/frontend-basics" element={<FrontendBasics />} />
  <Route path="/courses/frontend-advanced" element={<FrontendAdvanced />} />
  <Route path="/courses/javascript-advanced" element={<JavascriptAdvanced />} />
  <Route path="/courses/react-development" element={<ReactDevelopment />} />
  <Route path="/courses/backend-net" element={<BackendNet />} />
  <Route path="/courses/kids-programming" element={<KidsProgramming />} />

  <Route path="/:code" element={<AdminLogin />} />
  <Route path="/:code/login" element={<Login />} />
  <Route path="/:code/admin" element={<AdminPage />} />
  <Route path="*" element={<NotFound />} />
</Routes>

  );
}

export default App;
