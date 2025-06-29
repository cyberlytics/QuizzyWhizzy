import "bootstrap/dist/css/bootstrap.min.css";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import "../mixins.scss";
import "../App.css";
import socket from "../socket";

export default function JoinGame() {
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      gameCode: "",
      nickname: "",
    },
    onSubmit: async (values) => {
      try {
        const response = await fetch("http://localhost:5000/session/join", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            sessionId: values.gameCode,
            name: values.nickname,
          }),
        });

        if (!response.ok) {
          throw new Error("Beitritt zur Session fehlgeschlagen");
        }

        const data = await response.json();

        localStorage.setItem("sessionId", data.sessionId);
        localStorage.setItem("playerId", data.playerId);
        localStorage.setItem("playerName", data.playerName);
        localStorage.setItem("role", data.role);

        socket.emit("join", {
          sessionId: data.sessionId,
          playerId: data.playerId,
          playerName: data.playerName
        });
        
        navigate("/lobby", {
          state: {
            sessionId: data.sessionId,
            playerId: data.playerId,
            playerName: data.playerName,
            role: data.role,
          },
        });
      } catch (error) {
        console.error("Fehler beim Beitreten:", error);
        alert("Beitritt nicht möglich. Bitte überprüfe den Code.");
      }
    },
  });

  return (
    <div className="App">
      <header className="App-header">
        <div className="app-wrapper text-center">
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
            <h2 className="text-center">Spiel beitreten</h2>
            <Form onSubmit={formik.handleSubmit}>
              <div>
                <Form.Label htmlFor="gameCode"></Form.Label>
                <Form.Control
                  className="input-field autofill-input"
                  type="text"
                  id="gameCode"
                  name="gameCode"
                  size="lg"
                  value={formik.values.gameCode}
                  onChange={(e) => {
                      formik.setFieldValue("gameCode", e.target.value);
                    }}
                  onBlur={formik.handleBlur}
                  isInvalid={
                    !!formik.errors.gameCode && formik.touched.gameCode
                  }
                  placeholder="Beitrittscode"
                />
                <Form.Control.Feedback type="invalid">
                  {formik.errors.gameCode}
                </Form.Control.Feedback>
              </div>

              <div>
                <Form.Label htmlFor="nickname"></Form.Label>
                <Form.Control
                  className="input-field autofill-input"
                  type="text"
                  id="nickname"
                  name="nickname"
                  size="lg"
                  
                  value={formik.values.nickname}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  isInvalid={
                    !!formik.errors.nickname && formik.touched.nickname
                  }
                  placeholder="Dein Nickname"
                />
                <Form.Control.Feedback type="invalid">
                  {formik.errors.nickname}
                </Form.Control.Feedback>
              </div>

              <Button
                type="submit"
                className="button-class btn btn-primary w-100 fw-semibold mt-4"
                size="lg"
                style={{
                  paddingTop: "1vw",
                  paddingBottom: "1vw",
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
