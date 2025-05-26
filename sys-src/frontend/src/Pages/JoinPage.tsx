import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import "../mixins.scss";
import { joinAPI } from "../api";
import "../App.css";

export default function JoinGame() {
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      gameCode: "",
      nickname: "",
    },
    onSubmit: (values) => {
      const handleJoin = async () => {
        try {
          const res = await joinAPI(values.gameCode, values.nickname);
          console.log("Session beigetreten:", res.sessionId, res.playerId);
        } catch (err) {
          console.error("Fehler beim Beitreten:", err);
        }
      };
      handleJoin();
    },
  });

  return (
    <div className="App">
      <header className="App-header">
        <div className="app-wrapper mb-5 text-center">
          <div className="app-wrapper-header">
            <Button
              className="rounded-circle d-flex align-items-center justify-content-center"
              style={{
                width: "60px",
                height: "60px",
                WebkitTextStroke: "1px white",
                fontSize: "2rem",
              }}
              variant="primary"
              size="lg"
              onClick={() => navigate("/")}
            >
              <i className="bi bi-chevron-left"></i>
            </Button>
          </div>
          <div className="app-wrapper-center">
            <h2 className="text-center mb-3">Spiel beitreten</h2>
            <Form onSubmit={formik.handleSubmit}>
              <div className="mb-0">
                <Form.Label htmlFor="gameCode"></Form.Label>
                <Form.Control
                  className="nickname-input"
                  type="text"
                  id="gameCode"
                  name="gameCode"
                  size="lg"
                  style={{
                    paddingTop: "1.2rem",
                    paddingBottom: "1.2rem",
                    fontSize: "20px",
                    fontWeight: "600",
                    gap: "0.5rem",
                  }}
                  inputMode="numeric" // Zeigt auf Smartphones die Zahlentastatur
                  pattern="\d*" // HTML5 Musterprüfung für Zahlen
                  value={formik.values.gameCode}
                  onChange={(e) => {
                    // Nur erlauben, wenn der neue Wert NUR aus Ziffern besteht
                    if (/^\d*$/.test(e.target.value)) {
                      formik.setFieldValue("gameCode", e.target.value);
                    }
                  }}
                  onBlur={formik.handleBlur}
                  isInvalid={
                    !!formik.errors.gameCode && formik.touched.gameCode
                  }
                  placeholder="Enter Game Code"
                />
                <Form.Control.Feedback type="invalid">
                  {formik.errors.gameCode}
                </Form.Control.Feedback>
              </div>

              <div className="mb-4">
                <Form.Label htmlFor="nickname"></Form.Label>
                <Form.Control
                  className="nickname-input"
                  type="text"
                  id="nickname"
                  name="nickname"
                  size="lg"
                  style={{
                    paddingTop: "1.2rem",
                    paddingBottom: "1.2rem",
                    fontSize: "20px",
                    fontWeight: "600",
                  }}
                  value={formik.values.nickname}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  isInvalid={
                    !!formik.errors.nickname && formik.touched.nickname
                  }
                  placeholder="Enter Nickname"
                />
                <Form.Control.Feedback type="invalid">
                  {formik.errors.nickname}
                </Form.Control.Feedback>
              </div>

              <Button
                type="submit"
                className="btn btn-primary w-100 fw-semibold mt-5"
                size="lg"
                style={{
                  paddingTop: "1.2rem",
                  paddingBottom: "1.2rem",
                }}
                disabled={
                  !formik.values.nickname.trim() ||
                  !formik.values.gameCode.trim()
                }
              >
                <i className="bi bi-person-plus me-2"></i>
                Beitreten
              </Button>
            </Form>
          </div>
        </div>
      </header>
    </div>
  );
}
