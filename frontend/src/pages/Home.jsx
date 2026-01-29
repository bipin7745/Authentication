import React from "react";
import { useSelector } from "react-redux";

export default function Home() {
  // auth slice માંથી user / userInfo લીએ છીએ
  const { userInfo, user } = useSelector((state) => state.auth);

  // backend પ્રમાણે ક્યારેક userInfo હોય છે, ક્યારેક user
  const currentUser = user || userInfo;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>
          Welcome {currentUser ? currentUser.name : "Guest"} 👋
        </h1>

        {currentUser ? (
          <p style={styles.text}>
            You are logged in successfully. Enjoy your dashboard 🚀
          </p>
        ) : (
          <p style={styles.text}>
            Please login or register to continue.
          </p>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    padding: "20px",
  },
  card: {
    background: "#fff",
    padding: "40px 30px",
    borderRadius: "12px",
    width: "100%",
    maxWidth: "450px",
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
  },
  title: {
    marginBottom: "15px",
    color: "#333",
  },
  text: {
    fontSize: "16px",
    color: "#555",
  },
};
