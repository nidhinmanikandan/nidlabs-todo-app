import React from "react";
import "./Dashboard.css";
import Sidebar from "./Sidebar";
import ProfileBox from "./ProfileBox/ProfileBox";

const Dashboard = () => {
  return (
    <div className="dashboard-ui">
      <div className="sidebar-box">
        <Sidebar />
      </div>
      <div className="main-content">
        <div className="top-box-outer">
          <div className="top-inner-box">
            <div className="profile-box-import">
              <ProfileBox />
            </div>
          </div>
        </div>
        <div className="box-welcome">
          <h1>Welcome Nidhin Nido!</h1>
        </div>
        <div className="statistic-cards">
          <div className="stat-card total-tasks">
            <div className="card-icon">📊</div>
            <div className="card-content">
              <div className="card-value">24</div>
              <div className="card-label">Total Tasks</div>
            </div>
          </div>
          <div className="stat-card completed-tasks">
            <div className="card-icon">✅</div>
            <div className="card-content">
              <div className="card-value">12</div>
              <div className="card-label">Completed</div>
            </div>
          </div>
          <div className="stat-card pending-tasks">
            <div className="card-icon">⏳</div>
            <div className="card-content">
              <div className="card-value">8</div>
              <div className="card-label">Pending</div>
            </div>
          </div>
          <div className="stat-card todays-tasks">
            <div className="card-icon">📅</div>
            <div className="card-content">
              <div className="card-value">4</div>
              <div className="card-label">Today's Tasks</div>
            </div>
          </div>
        </div>

        <div className="todo-list-section">
          <div className="headerSection-addButton">
            <div className="list-header-section">My Tasks</div>
            <button className="new-task-button">
              <span>+</span>Add New Task
            </button>
          </div>
          <div className="filter-options">
            <button className="filter-all active">All</button>
            <button className="filter-active">Active</button>
            <button className="filter-completed">Completed</button>
          </div>

          <div className="todo-list-container">
            <div className="todo-item">
              <input type="checkbox" className="todo-checkbox" />
              <div className="todo-content">
                <div className="todo-text">Learn React components</div>
                <div className="todo-date">Today</div>
              </div>
              <button className="todo-delete">×</button>
            </div>

            <div className="todo-item">
              <input type="checkbox" className="todo-checkbox" />
              <div className="todo-content">
                <div className="todo-text">Learn React components</div>
                <div className="todo-date">Today</div>
              </div>
              <button className="todo-delete">×</button>
            </div>
          </div>
        </div>

        
        <div className="quick-actions">
          <div className="quick-task"></div>
          <div className="most-recent"></div>
          <div className="upcoming-deadlines"></div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
