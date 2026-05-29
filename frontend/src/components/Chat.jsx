import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import "../styles/chat.css"; 

const socket = io("http://localhost:5000");

const Chat = ({ orderId, userId }) => {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const scrollRef = useRef();

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/chat/${orderId}`
        );
        setMessages(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    if (orderId) fetchMessages();
  }, [orderId]);

  useEffect(() => {
    if (!orderId) return;
    socket.emit("joinRoom", orderId);
  }, [orderId]);

  useEffect(() => {
    socket.on("receiveMessage", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => socket.off("receiveMessage");
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!text.trim()) return;

    const msgData = {
      orderId,
      senderId: userId,
      text,
    };

    try {
      socket.emit("sendMessage", msgData);
      await axios.post("http://localhost:5000/api/chat", msgData);
      setText("");
    } catch (err) {
      console.log(err);
    }
  };

  return (
  <div className="chatBox">
    <div className="messagesBox">
      {messages.length === 0 && (
        <p className="noMessages">No messages yet</p>
      )}

      {messages.map((msg, index) => (
        <div
          key={index}
          ref={scrollRef}
          className={`messageRow ${
            msg.senderId === userId ? "sent" : "received"
          }`}
        >
          <div className="message">
            {msg.text}

            {msg.createdAt && (
              <div className="messageTime">
                {new Date(msg.createdAt).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>

    <div className="inputBox">
      <input
        type="text"
        placeholder="Type a message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={handleSend}>Send</button>
    </div>
  </div>
);
};

export default Chat;