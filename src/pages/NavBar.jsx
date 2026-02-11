import React from 'react';
import { Link } from 'react-router-dom';

const NavBar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">Client Management</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">Clients</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/add">Add Client</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;