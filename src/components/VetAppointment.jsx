import React, { useState } from "react";
import { Box, Typography, Grid, Card, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function VetAppointment() {
  const navigate = useNavigate();

  // Sample appointments data
  const [appointments, setAppointments] = useState([
    { id: 1, petName: "Buddy", ownerName: "Alice", date: "2025-10-12", time: "10:00 AM", status: "Scheduled" },
    { id: 2, petName: "Milo", ownerName: "Bob", date: "2025-10-12", time: "11:30 AM", status: "Scheduled" },
    { id: 3, petName: "Luna", ownerName: "Charlie", date: "2025-10-13", time: "09:00 AM", status: "Completed" },
  ]);

  // Mark appointment as completed
  const completeAppointment = (id) => {
    setAppointments(prev =>
      prev.map(app => app.id === id ? { ...app, status: "Completed" } : app)
    );
  };

  return (
    <Box sx={{ p: 4, minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      <Typography variant="h4" gutterBottom color="primary" align="center">
        🗓 Vet Appointments
      </Typography>

      <Grid container spacing={3} justifyContent="center">
        {appointments.map((app) => (
          <Grid item xs={12} sm={6} md={4} key={app.id}>
            <Card sx={{ p: 3, backgroundColor: app.status === "Completed" ? "#d6f5d6" : "#ffe0b3" }}>
              <Typography variant="h6">{app.petName}</Typography>
              <Typography variant="body2">Owner: {app.ownerName}</Typography>
              <Typography variant="body2">Date: {app.date}</Typography>
              <Typography variant="body2">Time: {app.time}</Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>Status: {app.status}</Typography>

              {app.status !== "Completed" && (
                <Button
                  variant="contained"
                  color="success"
                  onClick={() => completeAppointment(app.id)}
                >
                  Mark Completed
                </Button>
              )}
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Back to Vet Hub */}
      <Box sx={{ textAlign: "center", mt: 5 }}>
        <Button variant="outlined" color="secondary" onClick={() => navigate("/Vethome")}>
          Back to Vet Hub
        </Button>
      </Box>
    </Box>
  );
}
