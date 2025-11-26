// src/forms/stepthree.js
import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FormContext } from "./FormContext";
import Modal from "../components/Modal";

export default function Step3() {
  const { formData, setFormData } = useContext(FormContext);
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleSubmit = () => {
    setOpen(true);
    localStorage.removeItem("formData");
    setFormData({});
  };

  return (
    <div className="page-container">
      <div className="card">
        <h2>Review Details</h2>

        <div className="review-box">

          <div className="review-row">
            <strong>Name:</strong>
            <span>{formData.name || "—"}</span>
          </div>

          <div className="review-row">
            <strong>Email:</strong>
            <span>{formData.email || "—"}</span>
          </div>

          <div className="review-row">
            <strong>Phone:</strong>
            <span>{formData.phone || "—"}</span>
          </div>

          <div className="review-row">
            <strong>Address:</strong>
            <span>{formData.address || "—"}</span>
          </div>

          <div className="review-row">
            <strong>City:</strong>
            <span>{formData.city || "—"}</span>
          </div>

          <div className="review-row">
            <strong>Pincode:</strong>
            <span>{formData.pincode || "—"}</span>
          </div>

        </div>

        <div className="btn-row">
          <button className="btn btn-secondary" onClick={() => navigate("/step2")}>
            ← Back
          </button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            Submit ✔
          </button>
        </div>
      </div>

      <Modal
        open={open}
        title="Submission Successful"
        onClose={() => {
          setOpen(false);
          navigate("/");
        }}
      >
        <p>Your form has been submitted successfully. Thank you :)</p>
      </Modal>
    </div>
  );
}
