import React from 'react'
import './Sidebar.css'
import SearchBar from './SearchBar/SearchBar';

const Sidebar = () => {
  return (
    <div className='sidebar-content'>
      <div className="side-head">
        <h4>TODO</h4>
      </div>
      <div className="search-bar-box">
        <SearchBar />
      </div>
      <div className="navigation-menu">
        <div className="essentials-head">Essentials</div>
        <div className="tasks">Tasks</div>
        <div className="categories">Categories</div>
        <div className="calender">Calender</div>
        <div className="settings">Settings</div>
      </div>

    </div>
  )
}

export default Sidebar