import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import "../mixins.scss";
import { createAPI } from "../api";

export default function CreateGame() {
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      nickname: "",
    },
    validationSchema: Yup.object({
      nickname: Yup.string()
        .required("Please enter a nickname."),
    }),
    onSubmit: (values) => {
      alert(`Creating game with nickname: ${values.nickname}`);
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
        <div className="app-wrapper mb-5 text-center">
          <h2 className="text-center mb-4">Create Game</h2>
          <Form onSubmit={formik.handleSubmit}>
            <div className="mb-3">
              <Form.Label htmlFor="nickname" className="mt-3">Nickname</Form.Label>
              <Form.Control
                type="text"
                id="nickname"
                name="nickname"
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

            <Button type="submit" className="btn btn-primary w-100">
              Create Game
            </Button>
            <Button
              variant="secondary"
              className="w-100 mt-2"
              onClick={() => navigate("/")}
            >
              Zurück zur Hauptseite
            </Button>
          </Form>
        </div>
      </header>
    </div>
  );
}
