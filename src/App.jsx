import { Router, Route, Routes } from "react-router-dom";
import ProfileCard from "./page/ProfileCard"
import {profile } from "./data/profile"
import EditPage from "./page/EditPage"
import Home from "./home/Home"
import { useState } from "react";
import "./app.css"


function App() {

  const [profiles, setProfiles] = useState(profile);

  return (
    <>
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile/:id" element={<ProfileCard profiles={profiles}  setProfiles ={setProfiles} />}/>
        <Route path="/profile/:id/edit" element={<EditPage  profiles ={profiles} setProfiles={setProfiles} />}/>
    </Routes> 
    </>
  )
}

export default App