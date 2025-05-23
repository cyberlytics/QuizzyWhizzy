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
              variant="secondary"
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
                    backgroundColor: "#1c1920",
                    border: "10px solid #ffffff",
                    color: "#ffffff"
                  }}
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
              <div className="buttons">
                <Button
                  type="submit"
                  size="lg"
                  className="btn btn-primary w-100 fw-semibold my-2"
                  style={{
                    paddingTop: "1.2rem",
                    paddingBottom: "1.2rem",
                  }}
                >
                  <i className="bi bi-plus me-2"></i>
                  Spiel erstellen
                </Button>
              </div>
            </Form>
          </div>
        </div>
      </header>
    </div>
  );
}
