// import React from "react";
// import EventList from "./components/EventList";
// import AlertList from "./components/AlertList";
//
// function App() {
//   return (
//       <div style={{ maxWidth: 700, margin: "auto", padding: 30 }}>
//         <h1>Cybersecurity Threat Detector Dashboard</h1>
//         <EventList />
//         <AlertList />
//       </div>
//   );
// }
//
// export default App;


// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import EventList from "./components/EventList";
import EventDetails from "./components/EventDetails";
import AlertList from "./components/AlertList";

function App() {
    return (
        <Router>
            <div style={{ maxWidth: 700, margin: "auto", padding: 30 }}>
                <h1>Cybersecurity Threat Detector Dashboard</h1>
                <Routes>
                    <Route path="/" element={<EventList />} />
                    <Route path="/events/:id" element={<EventDetails />} />
                </Routes>
                <AlertList/>
            </div>
        </Router>
    );
}

export default App;

