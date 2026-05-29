import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/card.css"

function Card({ item, type, onApply }) {
  const [liked, setLiked] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="f-card">

   
      <div className="f-card-img">
        
       
        <div
          className="heart"
          onClick={() => setLiked(!liked)}
        >
          {liked ? "❤️" : "🤍"}
        </div>

        <img src="/default.png" alt="card" />
      </div>

      {/* CONTENT */}
      <div className="f-card-body">

        <h3 className="title">{item.title}</h3>

        <p className="desc">
          {item.description?.substring(0, 80)}...
        </p>

        {/* PRICE / BUDGET */}
        <div className="price">
          {type === "gig" ? (
            <span>₹{item.price}</span>
          ) : (
            <span>Budget: ₹{item.budget}</span>
          )}
        </div>

        {/* ACTION BUTTON */}
        <button
          className="view-btn"
          onClick={() =>
            navigate(
              type === "gig"
                ? `/gig/${item._id}`
                : `/job/${item._id}`
            )
          }
        >
          View
        </button>

      </div>
    </div>
  );
}

export default Card;