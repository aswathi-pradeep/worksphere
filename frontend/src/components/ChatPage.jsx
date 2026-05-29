import { useParams, useNavigate } from "react-router-dom";
import Chat from "../components/Chat";
import "../styles/chatPage.css";

const ChatPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();

  let user = null;
  try {
    const data = localStorage.getItem("currentUser");
    user = data && data !== "undefined" ? JSON.parse(data) : null;
  } catch {
    user = null;
  }

  const userId = user?._id || localStorage.getItem("userId");

  return (
    <div className="chatPage">
      <div className="chatHeader">
        <span
          style={{ cursor: "pointer", marginRight: "10px" }}
          onClick={() => navigate(-1)}
        >
          ⬅
        </span>
        💬 Order Chat
      </div>

      <div className="chatContainer">
        <Chat orderId={orderId} userId={userId} />
      </div>
    </div>
  );
};

export default ChatPage;