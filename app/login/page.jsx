"use client";

import React from "react";

export default function LoginPage() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        background: "linear-gradient(135deg, #1F1C2C, #928DAB)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "400px",
          padding: "40px",
          background: "rgba(255, 255, 255, 0.2)",
          borderRadius: "20px",
          boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.18)",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            color: "white",
            fontSize: "2rem",
            fontWeight: "600",
            marginBottom: "20px",
          }}
        >
          Welcome Back
        </h1>
        {/* Form Inputs */}
        <form>
          <input
            type="email"
            placeholder="Email"
            style={{
              width: "100%",
              padding: "10px",
              margin: "10px 0",
              borderRadius: "10px",
              border: "none",
              outline: "none",
              background: "rgba(255, 255, 255, 0.1)",
              color: "white",
              fontSize: "1rem",
              boxShadow: "inset 0 4px 6px rgba(0, 0, 0, 0.2)",
            }}
          />
          <input
            type="password"
            placeholder="Password"
            style={{
              width: "100%",
              padding: "10px",
              margin: "10px 0",
              borderRadius: "10px",
              border: "none",
              outline: "none",
              background: "rgba(255, 255, 255, 0.1)",
              color: "white",
              fontSize: "1rem",
              boxShadow: "inset 0 4px 6px rgba(0, 0, 0, 0.2)",
            }}
          />
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              margin: "20px 0",
              borderRadius: "10px",
              border: "none",
              fontSize: "1rem",
              color: "white",
              background: "var(--primary)",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) =>
              (e.target.style.background = "rgba(255, 255, 255, 0.3)")
            }
            onMouseOut={(e) =>
              (e.target.style.background = "var(--primary)")
            }
          >
            Login
          </button>
        </form>
        {/* Social Buttons */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "20px",
          }}
        >
          <button
            style={{
              flex: "1", /* 1 per btn */;