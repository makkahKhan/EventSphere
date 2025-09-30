// import React, { useState, useEffect, useRef } from "react";
// import axios from "axios";
// import { Send, Search, Users, ArrowLeft } from "lucide-react";
// import { useUnreadCounts } from "../hooks/useUnreadCounts";

// const API_BASE = "http://localhost:2000";

// const ChatApp = () => {
//   const [users, setUsers] = useState([]);
//   const [selectedUserId, setLocalSelectedUserId] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [content, setContent] = useState("");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [activeTab, setActiveTab] = useState("all");
//   const [showSidebar, setShowSidebar] = useState(true);
//   const [messageCounts, setMessageCounts] = useState({});

//   const bottomRef = useRef(null);
//   const [scrollOnNewMessage, setScrollOnNewMessage] = useState(false);

//   // This function replaces the hook and makes the component self-contained.
//   const updateMessageCounts = () => {
//     try {
//       const lastSeen = JSON.parse(localStorage.getItem("lastSeen") || "{}");
//       const newCounts = {};
//       users.forEach(user => {
//         const unseenMessages = messages.filter(
//           (msg) => idStr(msg.sender) === idStr(user._id) && new Date(msg.createdAt).getTime() > (lastSeen[user._id] || 0)
//         );
//         newCounts[user._id] = unseenMessages.length;
//       });
//       setMessageCounts(newCounts);
//     } catch (e) {
//       console.error("Error updating message counts:", e);
//     }
//   };

//   const currentUser = {
//     _id: localStorage.getItem("userId") || null,
//     name: localStorage.getItem("name") || "Me",
//     logo: localStorage.getItem("logo") || null,
//   };

//   const idStr = (v) => (v ? String(v) : "");
//   const getUserById = (uid) => users.find((u) => idStr(u._id) === idStr(uid));

//   const selectUser = (userId) => {
//     const ls = JSON.parse(localStorage.getItem("lastSeen") || "{}");
//     ls[userId] = Date.now();
//     localStorage.setItem("lastSeen", JSON.stringify(ls));
//     setLocalSelectedUserId(userId);
//     setShowSidebar(false);
//   };

//   // Fetch Current User
//   useEffect(() => {
//     if (!currentUser._id) return;
//     const fetchCurrentUser = async () => {
//       try {
//         const res = await axios.get(`${API_BASE}/user/${currentUser._id}`);
//         const u = res.data;
//         localStorage.setItem("name", u.name || currentUser.name);
//         localStorage.setItem("logo", u.logo || currentUser.logo);
//       } catch (err) {
//         console.error("fetchCurrentUser error:", err);
//       }
//     };
//     fetchCurrentUser();
//   }, [currentUser._id]);

//   // Fetch Users
//   useEffect(() => {
//     if (!currentUser._id) return;
//     const fetchUsers = async () => {
//       try {
//         const res = await axios.get(`${API_BASE}/api/users`, {
//           params: { role: activeTab },
//         });
//         const otherUsers = res.data.users.filter(
//           (u) => u._id !== currentUser._id
//         );
//         setUsers(otherUsers);
//       } catch (err) {
//         console.error("Error fetching users:", err);
//       }
//     };
//     fetchUsers();
//   }, [activeTab, currentUser._id]);

//   // Fetch Messages
//   useEffect(() => {
//     let intervalId;
//     if (!selectedUserId) {
//       setMessages([]);
//       return;
//     }

//     const fetchMessages = async () => {
//       try {
//         const res = await axios.get(`${API_BASE}/api/messages`, {
//           params: { user1: currentUser._id, user2: selectedUserId },
//         });
//         setMessages(res.data || []);
//       } catch (err) {
//         console.error("Error fetching messages:", err);
//       }
//     };

//     const markSeen = () => {
//       const ls = JSON.parse(localStorage.getItem("lastSeen") || "{}");
//       ls[selectedUserId] = Date.now();
//       localStorage.setItem("lastSeen", JSON.stringify(ls));
//       updateMessageCounts();
//     };

//     fetchMessages();
//     markSeen();
//     intervalId = setInterval(fetchMessages, 3000);

//     return () => clearInterval(intervalId);
//   }, [selectedUserId, currentUser._id]);

//   useEffect(() => {
//     updateMessageCounts();
//     const interval = setInterval(updateMessageCounts, 5000);
//     return () => clearInterval(interval);
//   }, [users, messages]);

//   // Auto Scroll
//   useEffect(() => {
//     if (scrollOnNewMessage && bottomRef.current) {
//       bottomRef.current.scrollIntoView({ behavior: "smooth", block: "end" });
//       setScrollOnNewMessage(false);
//     }
//   }, [messages, scrollOnNewMessage]);

//   // Send Message
//   const handleSend = async () => {
//     if (!content.trim() || !selectedUserId) return;
//     const text = content.trim();
//     setContent("");

//     try {
//       await axios.post(`${API_BASE}/api/messages`, {
//         sender: currentUser._id,
//         receiver: selectedUserId,
//         content: text,
//       });

//       const res = await axios.get(`${API_BASE}/api/messages`, {
//         params: { user1: currentUser._id, user2: selectedUserId },
//       });
//       setMessages(res.data || []);
//       setScrollOnNewMessage(true);

//       const ls = JSON.parse(localStorage.getItem("lastSeen") || "{}");
//       ls[selectedUserId] = Date.now();
//       localStorage.setItem("lastSeen", JSON.stringify(ls));
//       updateMessageCounts();
//     } catch (err) {
//       console.error("Error sending message:", err);
//     }
//   };

//   const filteredUsers = users.filter((u) =>
//     u.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="flex justify-center items-center w-full min-h-screen bg-gradient-to-br from-gray-900 to-gray-700 p-4 font-sans">
//       <div className="flex w-full h-[95vh] max-h-[900px] bg-white rounded-2xl shadow-2xl overflow-hidden relative md:w-[90%] lg:w-[75%]">
//         {/* Sidebar */}
//         <div className={`absolute md:relative w-full md:w-1/3 h-full bg-gray-900 flex flex-col transition-transform duration-300 z-10 ${showSidebar ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
//         {/* Modern Tabs */}
          
//           {/* Modern Tabs */}
          
// <div className="flex gap-2 p-3 bg-gray-800 overflow-x-auto scrollbar-thin scrollbar-thumb-amber-500 scrollbar-track-gray-700 whitespace-nowrap">
//   {["all", "organizer", "exhibitor", "attendee"].map((tab) => (
//     <button
//       key={tab}
//       onClick={() => setActiveTab(tab)}
//       className={`px-3 py-1 rounded-full  text-sm font-medium flex-shrink-0 transition ${
//         activeTab === tab
//           ? "bg-amber-500 text-white shadow-md"
//           : "bg-gray-700 text-gray-300 hover:bg-gray-600"
//       }`}
//     >
//       {tab.charAt(0).toUpperCase() + tab.slice(1)}
//     </button>
//   ))}
// </div>




//           {/* Search */}
//           <div className="p-3 border-b border-gray-700 text-white relative">
//             <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
//             <input
//               type="text"
//               placeholder="Search users..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full pl-10 pr-3 py-2 rounded-lg bg-gray-800 border border-gray-600 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
//             />
//           </div>

//           {/* User List */}
//           <div className="flex-1 overflow-y-auto text-sm font-medium">
//             {filteredUsers.length === 0 && (
//               <div className="text-gray-400 text-center mt-6">
//                 <Users className="mx-auto mb-2 w-8 h-8" />
//                 No users found
//               </div>
//             )}
//             {filteredUsers.map((u) => (
//               <div
//                 key={u._id}
//                 onClick={() => selectUser(u._id)}
//                 className={`p-3 flex items-center justify-between cursor-pointer transition-colors border-b border-gray-800 ${
//                   idStr(selectedUserId) === idStr(u._id)
//                     ? "bg-amber-500 text-white"
//                     : "hover:bg-gray-800 text-gray-200"
//                 }`}
//               >
//                 <div className="flex items-center gap-3">
//                   <img
//                     src={u.logo ? `${API_BASE}/uploads/${u.logo}` : "/defaultUser.png"}
//                     alt={u.name}
//                     className="w-10 h-10 rounded-full border border-gray-600 object-cover"
//                   />
//                   <span>{u.name}</span>
//                 </div>
//                 {messageCounts[u._id] > 0 && (
//                   <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
//                     {messageCounts[u._id]}
//                   </span>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Chat Area */}
//         <div className={`flex-1 flex flex-col absolute md:relative w-full h-full transition-transform duration-300 ${showSidebar && 'translate-x-full'} md:translate-x-0`}>
//           {!selectedUserId ? (
//             <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
//               <Users className="w-16 h-16 mb-4" />
//               <p className="text-center px-4">Select a user to start chatting</p>
//             </div>
//           ) : (
//             <>
//               {/* Header */}
//               <div className="p-4 border-b bg-gray-900 text-white flex items-center gap-3 shadow-md">
//                 <button onClick={() => setShowSidebar(true)} className="md:hidden p-2 rounded-full hover:bg-gray-800 transition">
//                   <ArrowLeft className="w-5 h-5" />
//                 </button>
//                 <img
//                   src={
//                     getUserById(selectedUserId)?.logo
//                       ? `${API_BASE}/uploads/${getUserById(selectedUserId)?.logo}`
//                       : "/defaultUser.png"
//                   }
//                   alt={getUserById(selectedUserId)?.name || "User"}
//                   className="w-12 h-12 rounded-full border border-gray-600 object-cover"
//                 />
//                 <span className="text-lg font-semibold">
//                   {getUserById(selectedUserId)?.name || "User"}
//                 </span>
//               </div>

//               {/* Messages */}
//               <div className="flex-1 overflow-y-auto p-4 bg-gradient-to-b from-gray-100 to-gray-200 flex flex-col gap-3">
//                 {messages.map((msg) => {
//                   const rawSender = msg.sender;
//                   const senderId = idStr(rawSender?._id ?? rawSender);
//                   const isMe = senderId === idStr(currentUser._id);
//                   const senderUser = getUserById(senderId) || currentUser;

//                   return (
//                     <div
//                       key={msg._id}
//                       className={`flex items-end gap-2 ${
//                         isMe ? "justify-end" : "justify-start"
//                       }`}
//                     >
//                       {!isMe && (
//                         <img
//                           src={
//                             senderUser.logo
//                               ? `${API_BASE}/uploads/${senderUser.logo}`
//                               : "/defaultUser.png"
//                           }
//                           alt={senderUser.name || "User"}
//                           className="w-8 h-8 rounded-full border border-gray-300 object-cover"
//                         />
//                       )}
//                       <div
//                         className={`px-4 py-2 rounded-2xl max-w-[70%] shadow transition ${
//                           isMe
//                             ? "bg-amber-400 text-black rounded-br-none"
//                             : "bg-white text-black rounded-bl-none"
//                         }`}
//                       >
//                         {!isMe && (
//                           <p className="text-xs font-semibold text-amber-600 mb-1">
//                             {senderUser.name}
//                           </p>
//                         )}
//                         <p className="text-sm">{msg.content}</p>
//                         {msg.createdAt && (
//                           <div className="text-[11px] text-gray-500 mt-1">
//                             {new Date(msg.createdAt).toLocaleTimeString()}
//                           </div>
//                         )}
//                       </div>
//                       {isMe && (
//                         <img
//                           src={
//                             currentUser.logo
//                               ? `${API_BASE}/uploads/${currentUser.logo}`
//                               : "/defaultUser.png"
//                           }
//                           alt={currentUser.name || "Me"}
//                           className="w-8 h-8 rounded-full border border-gray-300 object-cover"
//                         />
//                       )}
//                     </div>
//                   );
//                 })}
//                 <div ref={bottomRef} />
//               </div>

//               {/* Input */}
//               <div className="p-3 bg-gray-100 flex gap-2 border-t">
//                 <input
//                   type="text"
//                   value={content}
//                   onChange={(e) => setContent(e.target.value)}
//                   onKeyDown={(e) => {
//                     if (e.key === "Enter") handleSend();
//                   }}
//                   className="flex-1 border border-gray-400 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
//                   placeholder="Type a message..."
//                 />
//                 <button
//                   onClick={handleSend}
//                   className="bg-amber-500 text-white p-2 rounded-full hover:bg-amber-600 transition flex items-center justify-center"
//                 >
//                   <Send className="w-5 h-5" />
//                 </button>
//               </div>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChatApp;

import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Send, Search, Users, ArrowLeft } from "lucide-react";
import { useUnreadCounts } from "../hooks/useUnreadCounts"; // ✅ use the hook

const API_BASE = "http://localhost:2000";

const ChatApp = () => {
  const [users, setUsers] = useState([]);
  const [selectedUserId, setLocalSelectedUserId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [content, setContent] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [showSidebar, setShowSidebar] = useState(true);

  const bottomRef = useRef(null);
  const [scrollOnNewMessage, setScrollOnNewMessage] = useState(false);

  // ✅ useUnreadCounts hook
  const { messageCounts, setSelectedUserId: setHookSelectedUser } =
    useUnreadCounts();

  const currentUser = {
    _id: localStorage.getItem("userId") || null,
    name: localStorage.getItem("name") || "Me",
    logo: localStorage.getItem("logo") || null,
  };

  const idStr = (v) => (v ? String(v) : "");
  const getUserById = (uid) => users.find((u) => idStr(u._id) === idStr(uid));

  const selectUser = (userId) => {
    const ls = JSON.parse(localStorage.getItem("lastSeen") || "{}");
    ls[userId] = Date.now();
    localStorage.setItem("lastSeen", JSON.stringify(ls));

    setHookSelectedUser(userId); // ✅ update hook
    setLocalSelectedUserId(userId);
    setShowSidebar(false);
  };

  // Fetch Current User
  useEffect(() => {
    if (!currentUser._id) return;
    const fetchCurrentUser = async () => {
      try {
        const res = await axios.get(`${API_BASE}/user/${currentUser._id}`);
        const u = res.data;
        localStorage.setItem("name", u.name || currentUser.name);
        localStorage.setItem("logo", u.logo || currentUser.logo);
      } catch (err) {
        console.error("fetchCurrentUser error:", err);
      }
    };
    fetchCurrentUser();
  }, [currentUser._id]);

  // Fetch Users
  useEffect(() => {
    if (!currentUser._id) return;
    const fetchUsers = async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/users`, {
          params: { role: activeTab },
        });
        const otherUsers = res.data.users.filter(
          (u) => u._id !== currentUser._id
        );
        setUsers(otherUsers);
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    };
    fetchUsers();
  }, [activeTab, currentUser._id]);

  // Fetch Messages
  useEffect(() => {
    let intervalId;
    if (!selectedUserId) {
      setMessages([]);
      return;
    }

    const fetchMessages = async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/messages`, {
          params: { user1: currentUser._id, user2: selectedUserId },
        });
        setMessages(res.data || []);
      } catch (err) {
        console.error("Error fetching messages:", err);
      }
    };

    const markSeen = () => {
      const ls = JSON.parse(localStorage.getItem("lastSeen") || "{}");
      ls[selectedUserId] = Date.now();
      localStorage.setItem("lastSeen", JSON.stringify(ls));
      setHookSelectedUser(selectedUserId); // ✅ hook call
    };

    fetchMessages();
    markSeen();
    intervalId = setInterval(fetchMessages, 3000);

    return () => clearInterval(intervalId);
  }, [selectedUserId, currentUser._id, setHookSelectedUser]);

  // Auto Scroll
  useEffect(() => {
    if (scrollOnNewMessage && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth", block: "end" });
      setScrollOnNewMessage(false);
    }
  }, [messages, scrollOnNewMessage]);

  // Send Message
  const handleSend = async () => {
    if (!content.trim() || !selectedUserId) return;
    const text = content.trim();
    setContent("");

    try {
      await axios.post(`${API_BASE}/api/messages`, {
        sender: currentUser._id,
        receiver: selectedUserId,
        content: text,
      });

      const res = await axios.get(`${API_BASE}/api/messages`, {
        params: { user1: currentUser._id, user2: selectedUserId },
      });
      setMessages(res.data || []);
      setScrollOnNewMessage(true);

      const ls = JSON.parse(localStorage.getItem("lastSeen") || "{}");
      ls[selectedUserId] = Date.now();
      localStorage.setItem("lastSeen", JSON.stringify(ls));
      setHookSelectedUser(selectedUserId); // ✅ hook call
    } catch (err) {
      console.error("Error sending message:", err);
    }
  };

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex justify-center items-center w-full min-h-screen bg-gradient-to-br from-gray-900 to-gray-700 p-4 font-sans">
      <div className="flex w-full h-[95vh] max-h-[900px] bg-white rounded-2xl shadow-2xl overflow-hidden relative md:w-[90%] lg:w-[75%]">
        {/* Sidebar */}
        <div
          className={`absolute md:relative w-full md:w-1/3 h-full bg-gray-900 flex flex-col transition-transform duration-300 z-10 ${
            showSidebar ? "translate-x-0" : "-translate-x-full"
          } md:translate-x-0`}
        >
          {/* Tabs */}
          <div className="flex gap-2 p-3 bg-gray-800 overflow-x-auto scrollbar-thin scrollbar-thumb-amber-500 scrollbar-track-gray-700 whitespace-nowrap">
            {["all", "organizer", "exhibitor", "attendee"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1 rounded-full text-sm font-medium flex-shrink-0 transition ${
                  activeTab === tab
                    ? "bg-amber-500 text-white shadow-md"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="p-3 border-b border-gray-700 text-white relative">
            <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-2 rounded-lg bg-gray-800 border border-gray-600 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          {/* User List */}
          <div className="flex-1 overflow-y-auto text-sm font-medium">
            {filteredUsers.length === 0 && (
              <div className="text-gray-400 text-center mt-6">
                <Users className="mx-auto mb-2 w-8 h-8" />
                No users found
              </div>
            )}
            {filteredUsers.map((u) => (
              <div
                key={u._id}
                onClick={() => selectUser(u._id)}
                className={`p-3 flex items-center justify-between cursor-pointer transition-colors border-b border-gray-800 ${
                  idStr(selectedUserId) === idStr(u._id)
                    ? "bg-amber-500 text-white"
                    : "hover:bg-gray-800 text-gray-200"
                }`}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={
                      u.logo ? `${API_BASE}/uploads/${u.logo}` : "/defaultUser.png"
                    }
                    alt={u.name}
                    className="w-10 h-10 rounded-full border border-gray-600 object-cover"
                  />
                  <span>{u.name}</span>
                </div>
                {messageCounts[u._id] > 0 && (
                  <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    {messageCounts[u._id]}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div
          className={`flex-1 flex flex-col absolute md:relative w-full h-full transition-transform duration-300 ${
            showSidebar && "translate-x-full"
          } md:translate-x-0`}
        >
          {!selectedUserId ? (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
              <Users className="w-16 h-16 mb-4" />
              <p className="text-center px-4">Select a user to start chatting</p>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="p-4 border-b bg-gray-900 text-white flex items-center gap-3 shadow-md">
                <button
                  onClick={() => setShowSidebar(true)}
                  className="md:hidden p-2 rounded-full hover:bg-gray-800 transition"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <img
                  src={
                    getUserById(selectedUserId)?.logo
                      ? `${API_BASE}/uploads/${getUserById(selectedUserId)?.logo}`
                      : "/defaultUser.png"
                  }
                  alt={getUserById(selectedUserId)?.name || "User"}
                  className="w-12 h-12 rounded-full border border-gray-600 object-cover"
                />
                <span className="text-lg font-semibold">
                  {getUserById(selectedUserId)?.name || "User"}
                </span>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 bg-gradient-to-b from-gray-100 to-gray-200 flex flex-col gap-3">
                {messages.map((msg) => {
                  const rawSender = msg.sender;
                  const senderId = idStr(rawSender?._id ?? rawSender);
                  const isMe = senderId === idStr(currentUser._id);
                  const senderUser = getUserById(senderId) || currentUser;

                  return (
                    <div
                      key={msg._id}
                      className={`flex items-end gap-2 ${
                        isMe ? "justify-end" : "justify-start"
                      }`}
                    >
                      {!isMe && (
                        <img
                          src={
                            senderUser.logo
                              ? `${API_BASE}/uploads/${senderUser.logo}`
                              : "/defaultUser.png"
                          }
                          alt={senderUser.name || "User"}
                          className="w-8 h-8 rounded-full border border-gray-300 object-cover"
                        />
                      )}
                      <div
                        className={`px-4 py-2 rounded-2xl max-w-[70%] shadow transition ${
                          isMe
                            ? "bg-amber-400 text-black rounded-br-none"
                            : "bg-white text-black rounded-bl-none"
                        }`}
                      >
                        {!isMe && (
                          <p className="text-xs font-semibold text-amber-600 mb-1">
                            {senderUser.name}
                          </p>
                        )}
                        <p className="text-sm">{msg.content}</p>
                        {msg.createdAt && (
                          <div className="text-[11px] text-gray-500 mt-1">
                            {new Date(msg.createdAt).toLocaleTimeString()}
                          </div>
                        )}
                      </div>
                      {isMe && (
                        <img
                          src={
                            currentUser.logo
                              ? `${API_BASE}/uploads/${currentUser.logo}`
                              : "/defaultUser.png"
                          }
                          alt={currentUser.name || "Me"}
                          className="w-8 h-8 rounded-full border border-gray-300 object-cover"
                        />
                      )}
                    </div>
                  );
                })}
                <div ref={bottomRef} />
              </div>

              {/* Input */}
              <div className="p-3 bg-gray-100 flex gap-2 border-t">
                <input
                  type="text"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSend();
                  }}
                  className="flex-1 border border-gray-400 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                  placeholder="Type a message..."
                />
                <button
                  onClick={handleSend}
                  className="bg-amber-500 text-white p-2 rounded-full hover:bg-amber-600 transition flex items-center justify-center"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatApp;
