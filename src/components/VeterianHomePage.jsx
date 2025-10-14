import React from "react";
import { Box, Typography, Grid, Card, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function VeterianHomePage() {
  const navigate = useNavigate();

  // Define colors for each card
  const cardColors = {
    appointments: "#ffd6d6", // soft red
    notifications: "#fff0b3", // soft yellow
    petRecords: "#d6f5d6", // soft green
    chat: "#cce0ff", // soft blue
    healthTips: "#e6ccff", // soft purple
  };

  return (
    <Box sx={{ p: 4, backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      <Typography variant="h3" gutterBottom color="primary" align="center">
        🩺 VET CONNECT
      </Typography>

      <Typography variant="h5" align="center" sx={{ mb: 4 }}>
        Welcome! Manage appointments, view pet records, chat with pet owners, post health tips, and track notifications.
      </Typography>

      {/* Dashboard / Feature Cards */}
      <Grid container spacing={3} justifyContent="center">
        {/* 1. Appointments */}
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ p: 3, textAlign: "center", backgroundColor: cardColors.appointments }}>
            <Typography variant="h6" gutterBottom>Appointments</Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>View and manage scheduled appointments</Typography>
            <Button variant="contained" onClick={() => navigate("/VetAppointments")}>
              Go
            </Button>
          </Card>
        </Grid>

        {/* 2. Notifications */}
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ p: 3, textAlign: "center", backgroundColor: cardColors.notifications }}>
            <Typography variant="h6" gutterBottom>Notifications</Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>Check alerts for upcoming appointments & follow-ups</Typography>
            <Button variant="contained" onClick={() => navigate("/VetDashboard")}>
              Go
            </Button>
          </Card>
        </Grid>

        {/* 3. Pet Records */}
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ p: 3, textAlign: "center", backgroundColor: cardColors.petRecords }}>
            <Typography variant="h6" gutterBottom>Pet Records</Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>View & update medical records</Typography>
            <Button variant="contained" onClick={() => navigate("/VetMedicalRecords")}>
              Go
            </Button>
          </Card>
        </Grid>

        {/* 4. Chat */}
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ p: 3, textAlign: "center", backgroundColor: cardColors.chat }}>
            <Typography variant="h6" gutterBottom>Chat</Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>Consult and chat with pet owners</Typography>
            <Button variant="contained" onClick={() => navigate("/VetChat")}>
              Go
            </Button>
          </Card>
        </Grid>

        {/* 5. Health Tips */}
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ p: 3, textAlign: "center", backgroundColor: cardColors.healthTips }}>
            <Typography variant="h6" gutterBottom>Health Tips</Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>Post and manage health tips for pets</Typography>
            <Button variant="contained" onClick={() => navigate("/VetHealthTips")}>
              Go
            </Button>
          </Card>
        </Grid>
      </Grid>

      {/* Back to Main */}
      <Box sx={{ textAlign: "center", mt: 5 }}>
        <Button variant="outlined" color="secondary" onClick={() => navigate("/")}>
          Back to Home
        </Button>
      </Box>
    </Box>
  );
}
