import React, { useState } from "react";
import { Link, NavLink, useHistory } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { searchMovies, setQuery } from "../features/search/searchActions";

const Navbar = () => {
  const [text, setText] = useState("");
  const history = useHistory();
  const dispatch = useDispatch();
  const likesCount = Object.keys(useSelector((s) => s.likes.items)).length;
  const wishlistCount = Object.keys(useSelector((s) => s.wishlist.items)).length;
  const watchlistCount = Object.values(useSelector((s) => s.watchlist.items)).filter(
    (i) => i.status !== "watched"
  ).length;

  const onSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    dispatch(setQuery(text));
    dispatch(searchMovies(text));
    history.push(`/search?q=${encodeURIComponent(text)}`);
    setText("");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container">
        <Link className="navbar-brand brand-text" to="/">
          <i className="fas fa-film mr-2"></i>SceneIt
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-toggle="collapse"
          data-target="#mainNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <form className="form-inline mx-auto nav-search-form" onSubmit={onSubmit}>
            <input
              type="text"
              className="form-control nav-search-input"
              placeholder="Search movies..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </form>
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink className="nav-link" to="/likes">
                <i className="fas fa-heart"></i>
                {likesCount > 0 && <span className="badge badge-danger ml-1">{likesCount}</span>}
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/wishlist">
                <i className="fas fa-bookmark"></i>
                {wishlistCount > 0 && <span className="badge badge-warning ml-1">{wishlistCount}</span>}
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/watchlist">
                <i className="fas fa-calendar-alt"></i>
                {watchlistCount > 0 && <span className="badge badge-info ml-1">{watchlistCount}</span>}
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
