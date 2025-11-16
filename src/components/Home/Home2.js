import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              ABOUT <span className="purple"> SYNTAXCODE.ID </span>
            </h1>
            <p className="home-about-body">
              Syntaxcode.id is a technology-driven company focused on building
              smart, scalable, and impactful digital products. We are dedicated
              to helping businesses grow through modern, reliable, and
              innovation-centered solutions.
              <br />
              <br />
              Our expertise spans across{" "}
              <i>
                <b className="purple">
                  Web Development, Android Development, Machine Learning,
                  Artificial Intelligence,{" "}
                </b>
              </i>
              and sharing knowledge with the tech community through{" "}
              <b className="purple">technical blogging</b>.
              <br />
              <br />
              We strive to turn ideas into real-world solutions by combining
              clean engineering, thoughtful design, and future-ready
              technologies. Whether building digital platforms, smart systems,
              or intelligent automation tools, we ensure every project reflects
              precision, performance, and meaningful impact.
              <br />
              <br />
              At Syntaxcode.id, we believe technology should be crafted with
              passion, built with accuracy, and designed to make a difference.
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
