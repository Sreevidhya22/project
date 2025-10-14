import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PetDonationForm from "./PetDonationForm";
import PetDonationCard from "./PetDonationCard";
import pet1Img from "../assets/pet1.jpg";
import pet4Img from "../assets/pet4.jpg";


function PetDonation() {
  const navigate = useNavigate();

  const [pets, setPets] = useState([
    {
      id: 1,
      name: "Charlie",
      type: "Dog",
      age: "2 years",
      location: "MG Road, Kochi",
      date: "2025-10-02",
      donorName: "Anandhu",
      contact: "9876543210",
      img: pet1Img, // or add default image
    },
    {
      id: 2,
      name: "Luna",
      type: "Cat",
      age: "1 year",
      location: "Kaloor, Kochi",
      date: "2025-10-03",
      donorName: "Surya ",
      contact: "9847123456",
      img: pet4Img,
    },
  ]);

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "900px",
        margin: "40px auto",
        backgroundColor: "#e6ffe6",
        borderRadius: "10px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      {/* Back button */}
      <button
        onClick={() => navigate("/Home")}
        style={{
          padding: "10px 15px",
          backgroundColor: "#28a745",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        ← Back to Home
      </button>

      <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#333" }}>
        Pet Donations
      </h1>

      <PetDonationForm setPets={setPets} />

      <div style={{ marginTop: "20px" }}>
        {pets.map((pet) => (
          <PetDonationCard key={pet.id} pet={pet} />
        ))}
      </div>
    </div>
  );
}

export default PetDonation;
