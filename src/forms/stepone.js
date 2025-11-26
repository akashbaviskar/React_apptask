import React from "react";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { FormContext } from "./FormContext";

export default function Step1() {
  const { formData, setFormData } = useContext(FormContext);
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <div className="card">
        <h2>Personal Information</h2>

        <div className="form-group">
          <label>Full Name</label>
          <input
            name="name"
            value={formData.name || ""}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter your full name"
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            name="email"
            value={formData.email || ""}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="Enter your email"
          />
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input
            name="phone"
            value={formData.phone || ""}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="Enter phone number"
          />
        </div>

        <button className="btn btn-primary" onClick={() => navigate("/step2")}>
          Next →
        </button>
      </div>
    </div>
  );
}
