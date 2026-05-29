import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/card.css";
import "../styles/browseGigs.css"

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

function BrowseGigs() {
  const [gigs, setGigs] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  // const [search, setSearch] = useState("");
  // const [sort, setSort] = useState("");

  //const category = query.get("category");

  const navigate = useNavigate();
  const query = useQuery();

const category = query.get("category") || "";
const sort = query.get("sort") || "";
const search = query.get("search") || "";

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  useEffect(() => {
    fetchGigs();
    fetchWishlist();
  }, [category, search, sort]);


  const updateQuery = (key, value) => {
  const params = new URLSearchParams(location.search);

  if (value) {
    params.set(key, value);
  } else {
    params.delete(key);
  }

  navigate(`/gigs?${params.toString()}`);
};


  const fetchGigs = async () => {
    try {
      let url = "http://localhost:5000/gig/all?";

      if (category) url += `category=${category}&`;
      if (search) url += `search=${search}&`;
      if (sort) url += `sort=${sort}`;

      const res = await axios.get(url);
      setGigs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchWishlist = async () => {
    try {
      const res = await axios.get("http://localhost:5000/wishlist", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const ids = res.data
        .filter((i) => i.gig)
        .map((i) => i.gig._id);

      setWishlist(ids);
    } catch (err) {
      console.log(err);
    }
  };

  const toggleWishlist = async (gigId) => {
    await axios.post(
      "http://localhost:5000/wishlist/toggle",
      { type: "gig", gigId },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    fetchWishlist();
  };

  return (
     <div className="gigs-page">

    
    <div className="gigs-topbar">
      <input
  placeholder="Search gigs..."
  value={search}
  onChange={(e) => updateQuery("search", e.target.value)}
  className="search-input"
/>

      <select
  value={sort}
  onChange={(e) => updateQuery("sort", e.target.value)}
  className="sort-select"
>
  <option value="">Sort</option>
  <option value="newest">Newest</option>
  <option value="low">Price Low → High</option>
  <option value="high">Price High → Low</option>
  <option value="rating">Top Rated</option>
</select>
    </div>

    {/* 🏷 CATEGORY */}
    {category && (
      <h3 className="category-title">
        Category: {category}
      </h3>
    )}

      {/* 💼 GIG LIST */}
      <div className="card-container">
      {role === "client" &&
        gigs.map((gig) => (
          <div className="f-card" key={gig._id}>

            {/* ❤️ WISHLIST */}
            <div
              className="heart"
              onClick={() => toggleWishlist(gig._id)}
            >
              {wishlist.includes(gig._id) ? "❤️" : "🤍"}
            </div>

            {/* IMAGE */}
            <img
               src={
                  gig.gigImage
                     ?`http://localhost:5000/uploads/${gig.gigImage}`
                     : "https://via.placeholder.com/300x200"
                  }
                   className="card-img"
                   alt={gig.title}
            />

            <div className="f-card-body">

              <h3 className="title">{gig.title}</h3>

              <p className="desc">
                {gig.description?.substring(0, 80)}
              </p>
              <p className="category"><b>Category:</b>{gig.category}</p>
              

              <p className="price">₹{gig.price}</p>

              <button
                className="view-btn"
                onClick={() => navigate(`/gig/${gig._id}`)}
              >
                View Gig
              </button>

            </div>

          </div>
        ))}

    </div>
    </div>
  );
}

export default BrowseGigs;