import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import "../mixins.scss";
import { createAPI } from "../api";
import "../App.css";

export default function CreateGame() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      nickname: "",
    },
    onSubmit: (values) => {
      const handleCreate = async () => {
        try {
          const res = await createAPI(values.nickname);
          console.log("Session erstellt:", res.sessionId, res.playerId);
        } catch (err) {
          console.error("Fehler beim Erstellen:", err);
        }
      };
      handleCreate();
    },
  });

  return (
    <div className="App">
      <header className="App-header">
        <div className="app-wrapper mb-5">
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
            <h2 className="mb-4">Spiel erstellen</h2>
            <Form onSubmit={formik.handleSubmit}>
              <div className="mb-3">
                <Form.Control
                  className="nickname-input"
                  type="text"
                  id="nickname"
                  name="nickname"
                  value={formik.values.nickname}
                  style={{
                    paddingTop: "1.2rem",
                    paddingBottom: "1.2rem",
                    fontSize: "20px",
                    fontWeight: "600",
                  }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  isInvalid={
                    !!formik.errors.nickname && formik.touched.nickname
                  }
                  placeholder="Dein Nickname"
                />
              </div>
              <div className="buttons">
                <Button
                  type="submit"
                  size="lg"
                  className="btn btn-primary w-100 fw-semibold my-2"
                  style={{
                    paddingTop: "1.2rem",
                    paddingBottom: "1.2rem",
                  }}
                  disabled={!formik.values.nickname.trim()}
                  onClick={() => navigate("/lobby")}
                >
                  <i className="bi bi-clipboard2-check me-2"></i>
                  Erstellen
                </Button>
              </div>
            </Form>
          </div>
        </div>
      </header>
    </div>
  );
}
