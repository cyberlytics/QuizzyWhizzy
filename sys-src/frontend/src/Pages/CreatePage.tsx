import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import "../mixins.scss";

export default function CreateGame() {
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      nickname: "",
    },
    validationSchema: Yup.object({
      nickname: Yup.string().required("Please enter a nickname."),
    }),
    onSubmit: (values) => {
      alert(`Creating game with nickname: ${values.nickname}`);
    },
  });

  return (
    <div className="App">
      <header className="App-header">
        <div className="app-wrapper mb-5 text-center">
          <h2 className="text-center mb-4">Create Game</h2>
          <Form onSubmit={formik.handleSubmit}>
            <div className="mb-3">
              <Form.Label htmlFor="nickname" className="mt-3">
                Nickname
              </Form.Label>
              <Form.Control
                type="text"
                id="nickname"
                name="nickname"
                value={formik.values.nickname}
                style={{ paddingTop: "1.2rem", paddingBottom: "1.2rem" }}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                isInvalid={!!formik.errors.nickname && formik.touched.nickname}
                placeholder="Enter Nickname"
              />
              <Form.Control.Feedback type="invalid">
                {formik.errors.nickname}
              </Form.Control.Feedback>
            </div>
            <div className="buttons">
              <Button
              type="submit"
              size="lg"
              className="btn btn-primary w-100 fw-semibold my-2"
              style={{ paddingTop: "1.2rem", paddingBottom: "1.2rem" }}
            >
              Create Game
            </Button>
            <Button
              variant="secondary"
              size="lg"
              style={{ paddingTop: "1.2rem", paddingBottom: "1.2rem" }}
              className="w-100 mt-2 fw-semibold d-block w-100 my-2"
              onClick={() => navigate("/")}
            >
              Zurück zur Hauptseite
            </Button>
            </div>

            
          </Form>
        </div>
      </header>
    </div>
  );
}
