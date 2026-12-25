import { API_BASE_URL } from '../../apiConfig.js';
// ========================================
// 1. IMPORTS
// ========================================
import React, { useState, useEffect } from "react";
import ProfileSection from "./ProfileSection";
import OfferedSkills from "./OfferedSkills";
import WantedSkills from "./WantedSkills";
import AvailableSkills from "./AvailableSkills";
import CreateSkillForm from "./CreateSkillForm";
import MatchesSection from "./MatchesSection";
import IncomingRequests from "./IncomingRequests";
import ConnectionsSection from "./ConnectionsSection";
import DashboardHeader from './DashboardHeader';
import Navbar from "./Navbar.jsx";
import { getId } from './GetId.js';
import DashboardOverview from "./DashboardOverview.jsx";
import MeetingInvitations from "./MeetingInvitations.jsx";
import ConfirmedMeetings from './ConfirmedMeetings';


// ========================================
// 2. COMPONENT & STATES
// ========================================

const Dashboard = (props) => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  const [skills, setSkills] = useState([]);
  const [matches, setMatches] = useState([]);

  const [inCommingRequests, setInCommingRequests] = useState([]);
  const [connections, setConnections] = useState([]);
  const [sentRequests, setSentRequests] = useState([]);

  const [meetingLinks, setMeetingLinks] = useState({});

  const [showSkillForm, setShowSkillForm] = useState(false);

  const [editData, setEditData] = useState({
    name: "",
    bio: "",
    email: ""
  });

  const [skillData, setSkillData] = useState({
    name: "",
    description: ""
  });

  const [selectedConnectionId, setSelectedConnectionId] = useState(null);

  const [meetingDate, setMeetingDate] = useState('');

  const [meetingTime,setMeetingTime]=useState('');
  const [meetingInvitations,setMeetingInvitations]=useState([]);
  const [confirmedMeetings, setConfirmedMeetings] = useState([]);

  // ========================================
// 4. API FETCHING FUNCTIONS
// ========================================



  // -----------------------------------
  // Fetch Profile
  // -----------------------------------

  const fetchUser = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/profile`, {
        method: "GET",
        credentials: "include"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch profile");
      }

      setUser(data);
    } catch (error) {
      console.log("Unable to fetch user:", error.message);
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------------
  // Fetch Available Skills
  // -----------------------------------

  const fetchSkills = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/skills`, {
        method: "GET",
        credentials: "include"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Error fetching skills");
      }

      setSkills(data.skills);
    } catch (error) {
      console.log("Error fetching skills:", error.message);
    }
  };

  // -----------------------------------
  // Fetch Matches
  // -----------------------------------

  const getMatch = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/matches`, {
        method: "GET",
        credentials: "include"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Error getting matches");
      }

      setMatches(data.matches);
    } catch (error) {
      console.log("Error getting matches:", error.message);
    }
  };

  // -----------------------------------
  // Fetch Incoming Requests
  // -----------------------------------

  const getIncomingRequests = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/connection/requests`,
        {
          method: "GET",
          credentials: "include"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Error getting incoming requests"
        );
      }

      setInCommingRequests(data.requests || []);
    } catch (error) {
      console.log(
        "Error getting incoming requests:",
        error.message
      );
    }
  };

  // -----------------------------------
  // Fetch Accepted Connections
  // -----------------------------------

  const getConnections = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/connections`,
        {
          method: "GET",
          credentials: "include"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Error getting connections"
        );
      }

      setConnections(data.connection || []);
    } catch (error) {
      console.log(
        "Error getting connections:",
        error.message
      );
    }
  };

  // -----------------------------------
  // Fetch Sent Pending Requests
  // -----------------------------------

  const getSentRequests = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/connection/sent-requests`,
        {
          method: "GET",
          credentials: "include"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to fetch sent requests"
        );
      }

      const receiverIds = (data.requests || []).map((request) =>
        getId(request.receiver)
      );

      setSentRequests(receiverIds);
    } catch (error) {
      console.log(
        "Error fetching sent requests:",
        error.message
      );
    }
  };


// ========================================
// 5. INITIAL DATA FETCH
// ========================================

useEffect(() => {
  fetchUser();
  fetchSkills();
  getMatch();
  getIncomingRequests();
  getConnections();
  getSentRequests();
  getMeetingInvitations();
  getConfirmedMeetings();

  const intervalId = setInterval(() => {
    getMatch();
    getMeetingInvitations();
    getConfirmedMeetings();
  }, 15000);

  return () => clearInterval(intervalId);
}, []);

  // -----------------------------------
  // Add Offered Skill
  // -----------------------------------

  const addOfferedSkillHandler = async (skillId) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/add/offered-skill`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            skillId: skillId
          }),
          credentials: "include"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Error adding offered skill"
        );
      }

      setUser(data.user);
    } catch (error) {
      console.log(
        "Error adding offered skill:",
        error.message
      );
    }
  };

  // ========================================
// 6. SKILL HANDLERS
// ========================================



  // -----------------------------------
  // Add Wanted Skill
  // -----------------------------------

  const addWantedSkillHandler = async (skillId) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/add/wanted-skill`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            skillId: skillId
          }),
          credentials: "include"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Error adding wanted skill"
        );
      }

      setUser(data.user);
    } catch (error) {
      console.log(
        "Error adding wanted skill:",
        error.message
      );
    }
  };

  // -----------------------------------
  // Create New Skill
  // -----------------------------------

  const skillFormHandler = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `${API_BASE_URL}/add/skill`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          credentials: "include",
          body: JSON.stringify({
            name: skillData.name,
            description: skillData.description
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Error creating skill"
        );
      }

      setSkills((prevSkills) => [
        ...prevSkills,
        data.skill
      ]);

      setSkillData({
        name: "",
        description: ""
      });

      setShowSkillForm(false);
    } catch (error) {
      console.log(
        "Error creating skill:",
        error.message
      );
    }
  };

  //Remove offered skill

  const removeOfferedSkillHandler = async (skillId) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/remove/offered-skill`,
        {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json'
          },
          credentials: 'include',
          body: JSON.stringify({ skillId })
        }
      );
  
      const data = await response.json();
  
      if (!response.ok) {
        throw new Error(data.message || 'Failed to remove skill');
      }
  
      setUser(data.user);
    } catch (error) {
      alert(error.message);
    }
  };

  //remove wanted skill

  const removeWantedSkillHandler = async (skillId) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/remove/wanted-skill`,
        {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json'
          },
          credentials: 'include',
          body: JSON.stringify({ skillId })
        }
      );
  
      const data = await response.json();
  
      if (!response.ok) {
        throw new Error(data.message || 'Failed to remove skill');
      }
  
      setUser(data.user);
      getMatch();
    } catch (error) {
      alert(error.message);
    }
  };

  // ========================================
// 7. LOGOUT HANDLER
// ========================================


  // -----------------------------------
  // Logout
  // -----------------------------------

  const logoutFunc = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/logout`,
        {
          method: "POST",
          credentials: "include"
        }
      );

      if (!response.ok) {
        throw new Error("Error logging out");
      }

      props.onLogoutSuccess();
    } catch (error) {
      console.log(
        "Error logging out:",
        error.message
      );
    }
  };


  // ========================================
// 8. PROFILE HANDLERS
// ========================================



  // -----------------------------------
  // Begin Profile Editing
  // -----------------------------------

  const beginEdit = () => {
    setEditData({
      name: user.name,
      bio: user.bio || "",
      email: user.email
    });

    setEditing(true);
  };

  // -----------------------------------
  // Update Profile
  // -----------------------------------

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `${API_BASE_URL}/update/user`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: editData.name,
            bio: editData.bio,
            email: editData.email
          }),
          credentials: "include"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Error updating profile"
        );
      }

      setUser(data.user);
      setEditing(false);
    } catch (error) {
      console.log(
        "Error updating profile:",
        error.message
      );
    }
  };


  // ========================================
// 9. CONNECTION REQUEST HANDLERS
// ========================================




  // -----------------------------------
  // Send Connection Request
  // -----------------------------------

  const sendConnectionRequestHandler = async (matchId) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/send/connection-request`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            receiverId: matchId
          }),
          credentials: "include"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Error sending request"
        );
      }

      setSentRequests((prevRequests) => {
        const normalizedId = getId(matchId);

        if (prevRequests.includes(normalizedId)) {
          return prevRequests;
        }

        return [...prevRequests, normalizedId];
      });
    } catch (error) {
      console.log(
        "Error sending request:",
        error.message
      );
    }
  };

  // -----------------------------------
  // Accept Incoming Request
  // -----------------------------------

  const acceptRequestHandler = async (reqId) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/connection/accept`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            connectionId: reqId
          }),
          credentials: "include"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Error accepting request"
        );
      }

      setInCommingRequests((prevRequests) =>
        prevRequests.filter(
          (request) => request._id !== reqId
        )
      );

      await getConnections();
    } catch (error) {
      console.log(
        "Error accepting request:",
        error.message
      );
    }
  };

  // -----------------------------------
  // Reject Incoming Request
  // -----------------------------------

  const rejectRequestHandler = async (reqId) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/connection/reject`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            connectionId: reqId
          }),
          credentials: "include"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Error rejecting request"
        );
      }

      setInCommingRequests((prevRequests) =>
        prevRequests.filter(
          (request) => request._id !== reqId
        )
      );
    } catch (error) {
      console.log(
        "Error rejecting request:",
        error.message
      );
    }
  };


  // ========================================
// 10. MEETING LINK HANDLER
// ========================================



  // -----------------------------------
  // Update Meeting Link
  // -----------------------------------

  const updateMeetingLinkHandler = async (connectionId) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/connection/meeting-link`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          credentials: "include",
          body: JSON.stringify({
            connectionId,
            meetingLink: meetingLinks[connectionId] || ""
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Error updating meeting link"
        );
      }

      setConnections((prevConnections) =>
        prevConnections.map((connection) =>
          connection._id === connectionId
            ? data.connection
            : connection
        )
      );

      alert("Meeting link updated successfully!");

    } catch (error) {
      console.log("Meeting link error:", error.message);
      alert(error.message);
    }
  };

  const proposeMeetingHandler=async ()=>{
    if (!meetingDate) {
      alert('Please select a meeting date');
      return;
    }

    if (!meetingTime) {
      alert('Please select a meeting time');
      return;
    }

    const link =
  meetingLinks[selectedConnectionId] ??
  connections.find(c => c._id === selectedConnectionId)?.meetingLink ??
  '';

if (!link.trim()) {
  alert('Please enter a meeting link');
  return;
}

    const obj={
      connectionId:selectedConnectionId,
      date:meetingDate,
      time:meetingTime,
      link:link
    }
    
    try {
      const response = await fetch(`${API_BASE_URL}/proposemeeting`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(obj)
      });
    } catch (error) {
      alert(error.message);
    }

    const data = await response.json();

if (!response.ok) {
  throw new Error(data.message || 'Meeting proposal failed');
}

alert(data.message);
setSelectedConnectionId(null);
setMeetingDate('');
setMeetingTime('');
   
  }   


  const getMeetingInvitations = async () => {
    try{
      const response = await fetch(`${API_BASE_URL}/invitations`, {
        credentials: 'include'
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error('Failed to load invitations');
      }
  
      setMeetingInvitations(data.invitations);
    } catch (error) {
      console.log(error.message);
    }
  };
    
  const acceptMeetingHandler = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/accept/${id}`, {
        method: 'PATCH',
        credentials: 'include'
      });
  
      const data = await response.json();
  
      if (!response.ok) {
        throw new Error(data.message || 'Meeting accept failed');
      }
  
      alert(data.message);
      getMeetingInvitations();
      getConfirmedMeetings();
    } catch (error) {
      alert(error.message);
    }
  };


  const rejectMeetingHandler = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/reject/${id}`, {
        method: 'PATCH',
        credentials: 'include'
      });
  
      const data = await response.json();
  
      if (!response.ok) {
        throw new Error(data.message || 'Meeting decline failed');
      }
  
      alert(data.message);
      getMeetingInvitations();
      
    } catch (error) {
      alert(error.message);
    }
  };
  

  const getConfirmedMeetings = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/confirmed`, {
        credentials: 'include'
      });
  
      const data = await response.json();
  
      if (!response.ok) {
        throw new Error('Failed to load confirmed meetings');
      }
  
      setConfirmedMeetings(data.meetings);
    } catch (error) {
      console.log(error.message);
    }
  };



  // -----------------------------------
  // Render Dashboard
  // -----------------------------------
  return (
    <div   className="min-h-screen bg-slate-100 text-slate-900">
     
     <header className="sticky top-0 z-50">
  <Navbar
    logoutFunc={logoutFunc}
    activeSection={activeSection}
    setActiveSection={setActiveSection}
  />
</header>

      <DashboardHeader user={user} />
      {activeSection === 'dashboard' && (
  <DashboardOverview
    skills={skills}
    matches={matches}
    inCommingRequests={inCommingRequests}
    connections={connections}
    setActiveSection={setActiveSection}
  />
)}
    
    <main className="mx-auto max-w-6xl px-4 sm:px-6">

  {(activeSection === 'profile' ) && (
  <ProfileSection
    user={user}
    beginEdit={beginEdit}
    handleSubmit={handleSubmit}
    editData={editData}
    setEditData={setEditData}
    loading={loading}
    editing={editing}
    setEditing={setEditing}
    

  />
)}

{(activeSection==='skills')&&(
    <>
    
   <OfferedSkills user={user} skills={skills}
     removeOfferedSkillHandler={removeOfferedSkillHandler}
     />
  
   <WantedSkills
  user={user}
  skills={skills}
  removeWantedSkillHandler={removeWantedSkillHandler}
/>

   <AvailableSkills
     skills={skills}
     user={user}
     showSkillForm={showSkillForm}
     setShowSkillForm={setShowSkillForm}
     addOfferedSkillHandler={addOfferedSkillHandler}
     addWantedSkillHandler={addWantedSkillHandler}
     skillFormHandler={skillFormHandler}
     skillData={skillData}
     setSkillData={setSkillData}
   />
</>
)}
     
  
     {(activeSection==='matches')&&(
 <MatchesSection
 matches={matches}
 sentRequests={sentRequests}
 connections={connections}
 user={user}
 sendConnectionRequestHandler={sendConnectionRequestHandler}
/>

     )}

{(activeSection==='requests')&&(
  
  <IncomingRequests
  inCommingRequests={inCommingRequests}
  acceptRequestHandler={acceptRequestHandler}
  rejectRequestHandler={rejectRequestHandler}
/>)}


{(activeSection==='connections')&&(

<>

<ConfirmedMeetings confirmedMeetings={confirmedMeetings} />


<MeetingInvitations meetingInvitations={meetingInvitations}
 acceptMeetingHandler={acceptMeetingHandler} 
 rejectMeetingHandler={rejectMeetingHandler}/>


    <ConnectionsSection
    connections={connections}
    user={user}
    meetingLinks={meetingLinks}
    setMeetingLinks={setMeetingLinks}
    updateMeetingLinkHandler={updateMeetingLinkHandler}
    selectedConnectionId={selectedConnectionId}
setSelectedConnectionId={setSelectedConnectionId}
meetingDate={meetingDate}
setMeetingDate={setMeetingDate}
proposeMeetingHandler={proposeMeetingHandler}
meetingTime={meetingTime}
setMeetingTime={setMeetingTime}
  />


</>
)}

  </main>
     
    </div>

  );
};

export default Dashboard;



