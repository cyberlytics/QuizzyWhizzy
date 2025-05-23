import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import "../mixins.scss";
import "../App.css";
import { Col, Container, Row } from "react-bootstrap";

export default function QuestionPage() {
  const navigate = useNavigate();

  return (
    <div className="App">
      <header className="App-header">
        <div className="app-wrapper mb-5 text-center">
          <div className="app-wrapper-header">
            <Container className="my-4">
              <Row className="custom-grid-row align-items-center">
                <Col md={3} className="custom-grid-cell custom-grid-left text-center">
                  <p>Wer würde eher?</p>
                </Col>
                <Col md={9} className="custom-grid-cell">
                  <p>Wer würde eher einen Monat auf das Smartphone verzichten?</p>
                </Col>
              </Row>
            </Container>
          </div>
          <div className="app-wrapper-center"></div>
        </div>
      </header>
    </div>
  );
}
