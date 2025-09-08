import React from "react";
import {
  FaFolder,
  FaCheckSquare,
  FaMapMarkerAlt,
  FaBuilding,
  FaCalculator,
  FaCog,
  FaSitemap,
} from "react-icons/fa";

function Settings() {
  const cards = [
    {
      title: "Asset Categories",
      description: "Define and manage categories for your assets.",
      button: "Manage Categories",
      icon: <FaFolder />,
    },
    {
      title: "Asset Statuses",
      description: "Configure various lifecycle statuses for assets.",
      button: "Manage Statuses",
      icon: <FaCheckSquare />,
    },
    {
      title: "Departments / Locations",
      description: "Set up departments and physical locations.",
      button: "Manage Locations",
      icon: <FaMapMarkerAlt />,
    },
    {
      title: "Vendors",
      description: "Maintain a list of all your asset vendors.",
      button: "Manage Vendors",
      icon: <FaBuilding />,
    },
    {
      title: "Depreciation Methods",
      description: "Configure methods for asset depreciation.",
      button: "Manage Methods",
      icon: <FaCalculator />,
    },
    {
      title: "Service Types",
      description: "Define types of services related to assets.",
      button: "Manage Types",
      icon: <FaCog />,
    },
    {
      title: "Approval Hierarchies",
      description: "Set up multi-level approval workflows.",
      button: "Manage Hierarchies",
      icon: <FaSitemap />,
    },
  ];

  return (
    <div className="container-fluid p-1">
      {/* Header */}
      <h2 className="mb-1">Settings</h2>
      <h4>Master Data Setup</h4>
      <p className="mt-0">Configure master values used across the system.</p>

      {/* Master Data Section */}
      
      <div className="card p-4 shadow-md">
        
        <h6 className="fs-5 mb-3">Configurable Lists</h6>
        <div className="row">
          {cards.map((card, index) => (
            <div className="col-md-4 mb-3" key={index}>
              <div className="card shadow-md mt-4">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-1">
                    <span className="icon me-2 mb-2">{card.icon}</span>
                    <span className="card-title-text">{card.title}</span>
                  </div>
                  <p className="text-muted mb-3">{card.description}</p>
                  <button className="btn btn-sm w-100">{card.button}</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Settings;
