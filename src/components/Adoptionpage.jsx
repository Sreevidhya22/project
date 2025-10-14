import React from "react";
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

import pet1Img from "../assets/pet1.jpg";
import pet2Img from "../assets/pet2.jpg";
import pet3Img from "../assets/pet3.jpg";
import pet4Img from "../assets/pet4.jpg";
import pet5Img from "../assets/pet5.jpg";
import pet6Img from "../assets/pet6.jpg";
import pet7Img from "../assets/pet7.jpg";
import pet8Img from "../assets/pet8.jpg";
import pet9Img from "../assets/pet9.jpg";
import pet10Img from "../assets/pet10.jpg";
import pet11Img from "../assets/pet11.jpg";
import pet12Img from "../assets/pet12.jpg";
import pet13Img from "../assets/pet13.jpg";
import pet14Img from "../assets/pet14.jpg";
import pet15Img from "../assets/pet15.jpg";
import pet16Img from "../assets/pet16.jpg";
import pet17Img from "../assets/pet17.jpg";
import pet18Img from "../assets/pet18.jpg";
import pet19Img from "../assets/pet19.jpg";
import pet20Img from "../assets/pet20.jpg";

const pets = [
  { id: 1, name: "Bella", breed: "Golden Retriever", age: "2 years", image: pet1Img },
  { id: 2, name: "Charlie", breed: "Beagle", age: "1 year", image: pet2Img },
  { id: 3, name: "Luna", breed: "Persian Cat", age: "3 years", image: pet3Img },
  { id: 4, name: "Max", breed: "Labrador", age: "6 months", image: pet4Img },
  { id: 5, name: "Lucy", breed: "Siamese Cat", age: "2 years", image: pet5Img },
  { id: 6, name: "Rocky", breed: "Bulldog", age: "1 year", image: pet6Img },
  { id: 7, name: "Daisy", breed: "Pomeranian", age: "4 years", image: pet7Img },
  { id: 8, name: "Milo", breed: "Shih Tzu", age: "3 months", image: pet8Img },
  { id: 9, name: "Chloe", breed: "Ragdoll Cat", age: "2 years", image: pet9Img },
  { id: 10, name: "Cooper", breed: "German Shepherd", age: "5 years", image: pet10Img },
  { id: 11, name: "Lola", breed: "Maine Coon", age: "1 year", image: pet11Img },
  { id: 12, name: "Buddy", breed: "Boxer", age: "6 months", image: pet12Img },
  { id: 13, name: "Sophie", breed: "British Shorthair", age: "2 years", image: pet13Img },
  { id: 14, name: "Toby", breed: "Dachshund", age: "3 years", image: pet14Img },
  { id: 15, name: "Zoey", breed: "Bengal Cat", age: "4 months", image: pet15Img },
  { id: 16, name: "Oscar", breed: "Cocker Spaniel", age: "2 years", image: pet16Img },
  { id: 17, name: "Maggie", breed: "Norwegian Forest Cat", age: "5 years", image: pet17Img },
  { id: 18, name: "Bear", breed: "Rottweiler", age: "1 year", image: pet18Img },
  { id: 19, name: "Nala", breed: "Scottish Fold", age: "3 years", image: pet19Img },
  { id: 20, name: "Finn", breed: "Husky", age: "6 months", image: pet20Img },
];

export default function Adoptionpage() {
  const navigate = useNavigate();

  const handleAdoptClick = (petName) => {
    navigate("/adoptform", { state: { petName } }); // pass pet name to form
  };

  const handleBackClick = () => {
    navigate("/Home"); // always go to homepage
  };

  return (
    <Container sx={{ py: 5 }}>
      {/* Back Button */}
      <Box mb={3}>
        <Button variant="outlined" onClick={handleBackClick}>
          ← Back to Home
        </Button>
      </Box>

      <Box textAlign="center" mb={4}>
        <Typography variant="h3" fontWeight="bold" gutterBottom>
          🐾 Adopt a Friend
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Give a loving home to a furry companion and make a lifelong friend.
        </Typography>
      </Box>

      <Grid container spacing={7}>
        {pets.map((pet) => (
          <Grid item xs={12} sm={6} md={3} key={pet.id}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: 3,
                transition: "0.3s",
                "&:hover": { transform: "scale(1.03)", boxShadow: 6 },
              }}
            >
              <CardMedia component="img" height="190" image={pet.image} alt={pet.name} />
              <CardContent sx={{ textAlign: "center" }}>
                <Typography variant="h6">{pet.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {pet.breed}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {pet.age}
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  sx={{ mt: 2 }}
                  onClick={() => handleAdoptClick(pet.name)}
                >
                  Adopt Now
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
