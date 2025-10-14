import React, { useState } from "react";
import { Container, TextField, Button, Typography, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function VetConsultation() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    ownerName: "",
    petName: "",
    petType: "",
    contact: "",
    date: "",
    symptoms: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Appointment Data:", formData);
    setSubmitted(true);
    setFormData({
      ownerName: "",
      petName: "",
      petType: "",
      contact: "",
      date: "",
      symptoms: "",
    });
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5, mb: 5 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Vet Consultation Booking
      </Typography>

      {submitted && (
        <Typography variant="subtitle1" color="green" align="center">
          Appointment booked successfully!
        </Typography>
      )}

      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
        <TextField
          label="Owner Name"
          name="ownerName"
          value={formData.ownerName}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label="Pet Name"
          name="petName"
          value={formData.petName}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label="Pet Type (Dog/Cat/etc.)"
          name="petType"
          value={formData.petType}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label="Contact (Phone or Email)"
          name="contact"
          value={formData.contact}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label="Preferred Date & Time"
          name="date"
          type="datetime-local"
          value={formData.date}
          onChange={handleChange}
          fullWidth
          margin="normal"
          InputLabelProps={{ shrink: true }}
          required
        />
        <TextField
          label="Symptoms / Reason"
          name="symptoms"
          value={formData.symptoms}
          onChange={handleChange}
          fullWidth
          margin="normal"
          multiline
          rows={3}
        />

        <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
          Book Appointment
        </Button>

        {/* Back Button */}
        <Button
          variant="outlined"
          color="secondary"
          fullWidth
          sx={{ mt: 2 }}
          onClick={() => navigate("/Vet")}
        >
          Back
        </Button>
      </Box>
    </Container>
  );
}
