import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/card.css";
import "../styles/wishlist.css"

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  useEffect(() => {
    fetchWishlist();
  }, []);

  // ---------------- FETCH WISHLIST ----------------
  const fetchWishlist = async () => {
    try {
      const res = await axios.get("http://localhost:5000/wishlist", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const cleaned = res.data.filter((item) => item.job || item.gig);

      setWishlist(cleaned);
    } catch (err) {
      console.log(err);
    }
  };

  // ---------------- REMOVE FROM WISHLIST ----------------
  const removeFromWishlist = async (item) => {
    try {
      await axios.post(
        "http://localhost:5000/wishlist/toggle",
        {
          type: item.job ? "job" : "gig",
          jobId: item.job ? item.job._id : null,
          gigId: item.gig ? item.gig._id : null,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchWishlist();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="wishlist-page">
      <div className="wishlist-header">
        <h1>My Wishlist ❤️</h1>
        <p>Save jobs and gigs you want to come back to later.</p>
      </div>

      <div className="card-container">
        {wishlist.length === 0 ? (
          <div className="empty-wishlist">
            <div className="empty-icon">💔</div>
            <h2>Your wishlist is empty</h2>
            <p>
              Browse jobs and gigs, then tap the wishlist icon to save your
              favorites.
            </p>

           <button
  onClick={() =>
    navigate(role === "freelancer" ? "/jobs" : "/gigs")
  }
>
  {role === "freelancer" ? "Browse Jobs" : "Browse Gigs"}
</button>
          </div>
        ) : (
          wishlist.map((item) => {
            const data = item.job || item.gig;

            if (!data) return null;

            return (
              <div className="f-card" key={item._id}>
                {/* IMAGE */}
               <img
  src={
    item.gig
      ? data.gigImage
        ? `http://localhost:5000/uploads/${data.gigImage}`
        : "/default.png"
      : "/default.png"
  }
  className="card-img"
  alt={data.title}
/>

                {/* BODY */}
                <div className="f-card-body">
                  <h3 className="title">{data.title}</h3>

                  <p className="desc">
                    {data.description?.substring(0, 80)}
                    {data.description?.length > 80 ? "..." : ""}
                  </p>

                  <p className="price">
                    ₹{data.price || data.budget}
                  </p>

                  {/* VIEW BUTTON */}
                  <button
                    className="view-btn"
                    onClick={() =>
                      navigate(
                        item.job
                          ? `/job/${data._id}`
                          : `/gig/${data._id}`
                      )
                    }
                  >
                    View
                  </button>

                  {/* REMOVE BUTTON */}
                  <button
                    className="remove-btn"
                    onClick={() => removeFromWishlist(item)}
                  >
                    Remove ❤️
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default Wishlist;