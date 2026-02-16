import React, { useState } from "react";

/* IMPORT POSTERS FROM src/assets */
import oppenheimer from "./assets/oppenheimer.jpg";
import dune2 from "./assets/dune2.jpg";
import deadpool from "./assets/deadpool.jpg";
import napoleon from "./assets/napoleon.jpg";
import killers from "./assets/killers.jpg";
import fighter from "./assets/fighter.jpg";
import animal from "./assets/animal.jpg";
import dunki from "./assets/dunki.jpg";
import pathaan from "./assets/pathaan.jpg";
import jawan from "./assets/jawan.jpeg";
import marvels from "./assets/marvels.jpg";
import godzilla from "./assets/godzilla.jpeg";
import avatar2 from "./assets/avatar2.jpg";
import rrr from "./assets/rrr.jpg";
import salaar from "./assets/salaar.jpeg";
import dhurandhar from "./assets/dhurandhar.jpg";

function App() {
  const [page, setPage] = useState("home");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: ""
  });
  const [bookingId, setBookingId] = useState("");

  const movies = [
    { title: "Oppenheimer", image: oppenheimer },
    { title: "Dune Part Two", image: dune2 },
    { title: "Deadpool & Wolverine", image: deadpool },
    { title: "Napoleon", image: napoleon },
    { title: "Killers of the Flower Moon", image: killers },
    { title: "Fighter", image: fighter },
    { title: "Animal", image: animal },
    { title: "Dunki", image: dunki },
    { title: "Pathaan", image: pathaan },
    { title: "Jawan", image: jawan },
    { title: "The Marvels", image: marvels },
    { title: "Godzilla x Kong", image: godzilla },
    { title: "Avatar 2", image: avatar2 },
    { title: "RRR", image: rrr },
    { title: "Salaar", image: salaar },
    { title: "Dhurandhar", image: dhurandhar }
  ];

  const handleBooking = () => {
    const id = "BK" + Math.floor(100000 + Math.random() * 900000);
    setBookingId(id);
    setPage("success");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🎬 Movie Booking System</h1>

      {/* PAGE 1 - GRID */}
      {page === "home" && (
        <div style={styles.grid}>
          {movies.map((movie, index) => (
            <div
              key={index}
              style={styles.card}
              onClick={() => {
                setSelectedMovie(movie);
                setPage("details");
              }}
            >
              <img src={movie.image} alt={movie.title} style={styles.image} />
              <h3>{movie.title}</h3>
            </div>
          ))}
        </div>
      )}

      {/* PAGE 2 - DETAILS */}
      {page === "details" && selectedMovie && (
        <div style={styles.details}>
          <img src={selectedMovie.image} alt="" style={styles.detailImage} />
          <div>
            <h2>{selectedMovie.title}</h2>
            <p>Now Showing in Cinemas</p>
            <button style={styles.button} onClick={() => setPage("form")}>
              Book Seat
            </button>
            <button style={styles.button} onClick={() => setPage("home")}>
              Back
            </button>
          </div>
        </div>
      )}

      {/* PAGE 3 - FORM */}
      {page === "form" && (
        <div style={styles.form}>
          <h2>Enter Booking Details</h2>

          <input
            type="text"
            placeholder="Name"
            style={styles.input}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />

          <input
            type="email"
            placeholder="Email"
            style={styles.input}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Mobile"
            style={styles.input}
            onChange={(e) =>
              setFormData({ ...formData, mobile: e.target.value })
            }
          />

          <button style={styles.button} onClick={handleBooking}>
            Confirm Booking
          </button>
        </div>
      )}

      {/* PAGE 4 - SUCCESS */}
      {page === "success" && (
        <div style={styles.success}>
          <h2>Seat Booked Successfully 
🍿</h2>
          <p><strong>Booking ID:</strong> {bookingId}</p>
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Mobile:</strong> {formData.mobile}</p>

          <button style={styles.button} onClick={() => setPage("home")}>
            Go Home
          </button>
        </div>
      )}
    </div>
  );
}

/* DARK THEME STYLES */

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#0f0f0f",
    color: "white",
    padding: "40px",
    fontFamily: "Arial"
  },
  heading: {
    textAlign: "center",
    marginBottom: "40px"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "25px"
  },
  card: {
    backgroundColor: "#1c1c1c",
    padding: "15px",
    borderRadius: "10px",
    textAlign: "center",
    cursor: "pointer",
    border: "1px solid #2a2a2a"
  },
  image: {
    width: "100%",
    height: "350px",
    objectFit: "contain",
    backgroundColor: "#000",
    borderRadius: "8px"
  },
  details: {
    display: "flex",
    gap: "50px",
    marginTop: "50px",
    alignItems: "center"
  },
  detailImage: {
    width: "350px",
    objectFit: "contain",
    borderRadius: "10px",
    backgroundColor: "#000"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "350px",
    marginTop: "40px"
  },
  input: {
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #333",
    backgroundColor: "#1c1c1c",
    color: "white"
  },
  button: {
    padding: "12px",
    backgroundColor: "#ff3d3d",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "10px"
  },
  success: {
    marginTop: "50px"
  }
};

export default App;
