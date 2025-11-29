import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import ResourceGrid from "./components/ResourceGrid";
import AdminPanel from "./components/AdminPanel";
import UserPanel from "./components/UserPanel";
import Feedback from "./components/Feedback";
import Modal from "./components/Modal";
import Footer from "./components/Footer";
import Login from "./components/Login";
import { resourcesData } from "./data/resources";
import "./App.css";

export default function App() {
  const [resources, setResources] = useState(resourcesData);
  const [requests, setRequests] = useState([]);
  const [selectedResource, setSelectedResource] = useState(null);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showUser, setShowUser] = useState(false);
  const [role, setRole] = useState(null);
  const [user, setUser] = useState(null);
  const [activeSection, setActiveSection] = useState("home");

  const handleLogin = (userData) => {
    setRole(userData.role);
    setUser(userData);
    
    // Auto-show appropriate panel based on role
    if (userData.role === "admin") {
      setShowAdmin(true);
      setShowUser(false);
      setActiveSection("admin");
    } else {
      setShowUser(true);
      setShowAdmin(false);
      setActiveSection("user");
    }
  };

  const handleLogout = () => {
    setRole(null);
    setUser(null);
    setShowAdmin(false);
    setShowUser(false);
    setActiveSection("home");
  };

  const handleSearch = (query) => {
    if (!query.trim()) {
      setResources(resourcesData);
      return;
    }
    const filtered = resourcesData.filter(
      (r) =>
        r.title.toLowerCase().includes(query.toLowerCase()) ||
        r.description.toLowerCase().includes(query.toLowerCase()) ||
        r.type.toLowerCase().includes(query.toLowerCase())
    );
    setResources(filtered);
  };

 const addResource = (resource) => {
  const newResource = {
    id: Date.now(),
    title: resource.title,
    description: resource.description,
    type: resource.type,
    approved: true,

    image:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=400&q=80",

    // IMPORTANT — FILE SUPPORT
    fileName: resource.fileName,
    fileType: resource.fileType,
    fileURL: resource.fileURL
  };

  setResources([...resources, newResource]);

  alert("Resource added successfully!");
};


  const sendRequest = (req) => {
    const newRequest = { 
      id: Date.now(), 
      ...req, 
      status: "pending",
      requestedBy: user?.username || "User"
    };
    setRequests([...requests, newRequest]);
    alert("Request sent to Admin for review!");
  };

  const approveRequest = (id) => {
  const req = requests.find((r) => r.id === id);

  if (req) {
    const newResource = {
      id: Date.now(),
      title: req.title,
      description: req.description,
      type: req.type,
      approved: true,

      image:
        "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=400&q=80",

      // In case later user uploads files
      fileName: req.fileName || null,
      fileType: req.fileType || null,
      fileURL: req.fileURL || null
    };

    setResources([...resources, newResource]);
    setRequests(requests.filter((r) => r.id !== id));

    alert("Request approved and added to resources!");
  }
};


  const denyRequest = (id) => {
    setRequests(requests.filter((r) => r.id !== id));
    alert("Request denied and removed.");
  };

  const toggleAdmin = () => {
    setShowAdmin(!showAdmin);
    setShowUser(false);
    setActiveSection(showAdmin ? "home" : "admin");
  };

  const toggleUser = () => {
    setShowUser(!showUser);
    setShowAdmin(false);
    setActiveSection(showUser ? "home" : "user");
  };

  const navigateToHome = () => {
    setActiveSection("home");
    setShowAdmin(false);
    setShowUser(false);
  };

  // Show login if not authenticated
  if (!role) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <Header 
        role={role}
        user={user}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        toggleAdmin={toggleAdmin}
        toggleUser={toggleUser}
      />
      
      <button
        onClick={handleLogout}
        className="logout-btn"
      >
        🚪 Logout ({user?.username})
      </button>

      {/* Show home section or role-specific panel */}
      {activeSection === "home" && (
        <>
          <Hero onSearch={handleSearch} />
          <Categories />
          <ResourceGrid resources={resources} onSelect={setSelectedResource} />
          <Feedback />
        </>
      )}

      {role === "user" && activeSection === "user" && (
        <UserPanel sendRequest={sendRequest} user={user} />
      )}
      
      {role === "admin" && activeSection === "admin" && (
        <AdminPanel
          addResource={addResource}
          requests={requests}
          approve={approveRequest}
          deny={denyRequest}
        />
      )}

      {selectedResource && (
        <Modal 
          resource={selectedResource} 
          onClose={() => setSelectedResource(null)} 
        />
      )}
      
      <Footer />
    </div>
  );
}