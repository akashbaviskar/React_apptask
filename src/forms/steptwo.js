import React from "react";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { FormContext } from "./FormContext";

export default function Step2() {
  const { formData, setFormData } = useContext(FormContext);
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <div className="card">
        <h2>Address Details</h2>

        <div className="form-group">
          <label>Address</label>
          <input
            name="address"
            value={formData.address || ""}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            placeholder="Enter complete address"
          />
        </div>

        <div className="form-group">
          <label>City</label>
          <input
            name="city"
            value={formData.city || ""}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            placeholder="Enter city"
          />
        </div>

        <div className="form-group">
          <label>Pincode</label>
          <input
            name="pincode"
            value={formData.pincode || ""}
            onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
            placeholder="Enter pincode"
          />
        </div>

        <div className="btn-row">
          <button className="btn btn-secondary" onClick={() => navigate("/step1")}>
            ← Back
          </button>
          <button className="btn btn-primary" onClick={() => navigate("/review")}>
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
