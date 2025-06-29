import "bootstrap/dist/css/bootstrap.min.css";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import "../mixins.scss";
import "../App.css";
import socket from "../socket";

export default function CreateGame() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      nickname: "",
    },
    onSubmit: async (values) => {
      try {
        const response = await fetch("http://localhost:5000/session/create", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name: values.nickname }),
        });

        const data = await response.json();

        if (response.ok) {
          localStorage.setItem("sessionId", data.sessionId);
          localStorage.setItem("playerId", data.playerId);
          localStorage.setItem("playerName", data.playerName);
          localStorage.setItem("role", data.role);
          console.log("role", data.role);

          socket.emit("join", {
            sessionId: data.sessionId,
            playerId: data.playerId,
            playerName: data.playerName,
          });

          navigate("/lobby", {
            state: {
              sessionId: data.sessionId,
              playerId: data.playerId,
              playerName: data.playerName,
              role: data.role,
            },
          });
        } else {
          <div className="alert alert-primary" role="alert">
            Fehler beim Erstellen der Session.
          </div>;
        }
      } catch (error) {
        console.error("Fehler:", error);
        <div className="alert alert-primary" role="alert">
          Server nicht erreichbar.
        </div>;
      }
    },
  });

  return (
    <div className="App">
      <header className="App-header">
        <div className="app-wrapper">
          <div className="app-wrapper-header">
            <Button
              className="button-class rounded-circle d-flex align-items-center justify-content-center"
              variant="primary"
              size="lg"
              onClick={() => navigate("/")}
            >
              <i className="bi bi-chevron-left"></i>
            </Button>
          </div>
          <div className="app-wrapper-center">
            <h2 className="mb-4">📝 Spiel erstellen</h2>
            <Form onSubmit={formik.handleSubmit}>
              <div className="mb-3">
                <Form.Control
                  className="input-field autofill-input"
                  type="text"
                  id="nickname"
                  name="nickname"
                  value={formik.values.nickname}
                  size="lg"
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
                  className="button-class btn btn-primary w-100 fw-semibold my-2"
                  disabled={!formik.values.nickname.trim()}
                  onClick={() => navigate("/lobby")}
                >
                  ✅ Erstellen
                </Button>
              </div>
            </Form>
          </div>
        </div>
      </header>
    </div>
  );
}
