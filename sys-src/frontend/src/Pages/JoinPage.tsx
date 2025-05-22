import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import "../mixins.scss";

export default function JoinGame() {
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      gameCode: "",
      nickname: "",
    },
    validationSchema: Yup.object({
      gameCode: Yup.string().required("Please enter a game code."),
      nickname: Yup.string().required("Please enter a nickname."),
    }),
    onSubmit: (values) => {
      alert(
        `Joining game with code: ${values.gameCode} and nickname: ${values.nickname}`
      );
      // TODO: Actual join logic here
    },
  });

  return (
    <div className="App">
      <header className="App-header">
        <div className="app-wrapper mb-5 text-center">
          <h2 className="text-center mb-4">Join Game</h2>
          <Form onSubmit={formik.handleSubmit}>
            <div className="mb-3">
              <Form.Label htmlFor="gameCode">Game Code</Form.Label>
              <Form.Control
                type="text"
                id="gameCode"
                name="gameCode"
                size="lg"
                style={{ paddingTop: "1.2rem", paddingBottom: "1.2rem" }}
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
                isInvalid={!!formik.errors.gameCode && formik.touched.gameCode}
                placeholder="Enter Game Code"
              />
              <Form.Control.Feedback type="invalid">
                {formik.errors.gameCode}
              </Form.Control.Feedback>

              <Form.Label htmlFor="nickname" className="mt-3">
                Nickname
              </Form.Label>
              <Form.Control
                type="text"
                id="nickname"
                name="nickname"
                size="lg"
                style={{ paddingTop: "1.2rem", paddingBottom: "1.2rem" }}
                value={formik.values.nickname}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                isInvalid={!!formik.errors.nickname && formik.touched.nickname}
                placeholder="Enter Nickname"
              />
              <Form.Control.Feedback type="invalid">
                {formik.errors.nickname}
              </Form.Control.Feedback>
            </div>

            <Button
              type="submit"
              className="btn btn-primary w-100 fw-semibold"
              size="lg"
              style={{ paddingTop: "1.2rem", paddingBottom: "1.2rem" }}
            >
              Join
            </Button>

            <Button
              variant="secondary"
              className="w-100 mt-2 fw-semibold"
              onClick={() => navigate("/")}
              size="lg"
              style={{ paddingTop: "1.2rem", paddingBottom: "1.2rem" }}
            >
              Zurück zur Hauptseite
            </Button>
          </Form>
        </div>
      </header>
    </div>
  );
}
