import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import hussioNext from "../../Assets/Projects/hussio-nextjs.png";
import shopifyHussio from "../../Assets/Projects/shopify-hussio.png";
import hussioKhaoSat from "../../Assets/Projects/hussio-khaosat.png";
import airbnbNext from "../../Assets/Projects/airbnb-nextjs.png";
import shoeStore from "../../Assets/Projects/shoe-store.png";
import hanuNails from "../../Assets/Projects/hanu-nails.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          Dự Án <strong className="purple">Gần Đây </strong>
        </h1>
        <p style={{ color: "white" }}>
          Đây là một vài dự án tôi đã và đang triển khai gần đây.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={hussioNext}
              isBlog={false}
              title="HUSSIO — Next.js Storefront"
              description="Website thương mại điện tử của thương hiệu thời trang nam smart casual HUSSIO, xây dựng bằng Next.js + TypeScript + Tailwind CSS. Tối ưu UI/UX, mobile-first, SEO-first và Conversion Rate Optimization (CRO) cho hành trình mua hàng mượt mà."
              ghLink="https://github.com/HuaThinhHung/Hussio_Nextjs"
              demoLink="https://hussio-nextjs.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={shopifyHussio}
              isBlog={false}
              title="Shopify HUSSIO Store"
              description="Tùy biến Shopify Theme cho HUSSIO bằng Liquid, HTML, CSS, JavaScript. Hệ thống section và component tái sử dụng trong Theme Editor, tích hợp Shopify Admin API, Metaobjects, Product Variants và tracking analytics đầy đủ."
              ghLink="https://github.com/HuaThinhHung/Shopify-Hussio-Store"
              demoLink="https://shopify-hussio-store.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={hussioKhaoSat}
              isBlog={false}
              title="HUSSIO Khảo Sát Khách Hàng"
              description="Trang khảo sát thu thập insight khách hàng HUSSIO — phục vụ phát triển sản phẩm và chiến lược marketing. Form mượt mà trên mobile, validate dữ liệu chặt và export kết quả phục vụ phân tích."
              ghLink="https://github.com/HuaThinhHung/Hussio_Khao_Sat"
              demoLink="https://hussio-khao-sat.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={airbnbNext}
              isBlog={false}
              title="Airbnb Clone — Next.js Capstone"
              description="Capstone project clone Airbnb full-stack với Next.js + TypeScript ở frontend và Express + ORM ở backend. Hệ thống đặt phòng, xác thực người dùng, tìm kiếm theo địa điểm, upload ảnh và quản trị admin."
              ghLink="https://github.com/HuaThinhHung/AirBnb_Next_Js"
              demoLink="https://air-bnb-next-js-ten.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={shoeStore}
              isBlog={false}
              title="Shoe Store — E-commerce"
              description="Dự án e-commerce sneakers responsive với HTML, CSS, JavaScript thuần. Trang sản phẩm, giỏ hàng, lọc theo brand/size và hệ thống thanh toán giả lập. Tối ưu trải nghiệm mua sắm trên cả desktop và mobile."
              ghLink="https://github.com/HuaThinhHung/Shoe-Store-Project"
              demoLink="https://shoe-store-project-rosy.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={hanuNails}
              isBlog={false}
              title="Hanu Nails — Salon Website"
              description="Website đặt lịch cho tiệm nail Hanu Nails với TypeScript + React. Trang dịch vụ, gallery, form đặt lịch và liên hệ tích hợp. Tông màu pastel nhẹ nhàng, ưu tiên trải nghiệm trên mobile của khách hàng nữ."
              ghLink="https://github.com/HuaThinhHung/Hanu_Nails"
              demoLink="https://hanu-nails.vercel.app/"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
