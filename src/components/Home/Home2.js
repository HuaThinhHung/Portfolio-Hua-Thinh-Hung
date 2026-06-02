import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/Profile/portrait-1.png";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
  AiFillFacebook,
  AiFillInstagram,
  AiFillYoutube,
} from "react-icons/ai";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              ĐÔI LỜI <span className="purple"> GIỚI THIỆU </span> VỀ TÔI
            </h1>
            <p className="home-about-body">
              Tôi là một <b className="purple">Frontend Developer</b> đam mê
              biến ý tưởng thành các sản phẩm web ổn định, tối ưu và dễ dùng.
              Hành trình code của tôi xoay quanh việc xây dựng những trải nghiệm
              người dùng mượt mà và những hệ thống thương mại điện tử thực chiến.
              <br />
              <br />
              Tôi sử dụng thành thạo
              <i>
                <b className="purple">
                  {" "}
                  JavaScript, TypeScript, React.js, Next.js{" "}
                </b>
              </i>
              cùng với <b className="purple">Node.js, Express</b> ở backend và
              <b className="purple"> Shopify Liquid</b> cho thương mại điện tử.
              <br />
              <br />
              Lĩnh vực tôi tập trung là phát triển
              <i>
                <b className="purple">
                  {" "}
                  Web Application, Shopify Store, AI Automation{" "}
                </b>
              </i>
              và tối ưu Conversion Rate, SEO, hiệu năng cho thương hiệu thời
              trang nam <b className="purple">HUSSIO</b>.
              <br />
              <br />
              Mỗi khi có cơ hội, tôi thích xây dựng dự án với
              <b className="purple"> Next.js </b>, <b className="purple">Tailwind CSS </b>
              và các công cụ AI như{" "}
              <i>
                <b className="purple">Claude Code</b>,{" "}
                <b className="purple">ChatGPT</b>,{" "}
                <b className="purple">n8n</b>.
              </i>
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="Hứa Thịnh Hưng" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>KẾT NỐI VỚI TÔI</h1>
            <p>
              Đừng ngại <span className="purple">kết nối </span>với tôi nhé
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/HuaThinhHung"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.facebook.com/huahung0601/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillFacebook />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.youtube.com/@huahung0601"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillYoutube />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.instagram.com/huahung0601/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillInstagram />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
