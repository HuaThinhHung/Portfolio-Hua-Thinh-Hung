import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Xin chào! Tôi là{" "}
            <span className="purple">Hứa Thịnh Hưng</span>, sống và làm việc tại{" "}
            <span className="purple">TP. Hồ Chí Minh, Việt Nam</span>.
            <br />
            Hiện tại tôi đang đảm nhận vai trò{" "}
            <span className="purple">IT Executive & Shopify Developer</span> tại{" "}
            <span className="purple">HUSSIO</span> — thương hiệu thời trang nam
            smart casual.
            <br />
            Tôi tập trung vào{" "}
            <span className="purple">Frontend Development</span>,{" "}
            <span className="purple">Shopify Theme</span>,{" "}
            <span className="purple">AI Automation</span> và tối ưu hệ thống
            thương mại điện tử.
            <br />
            <br />
            Ngoài công việc lập trình, tôi còn yêu thích những hoạt động giúp
            mình giữ được sự sáng tạo và năng lượng tích cực:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Khám phá AI &amp; Automation mới
            </li>
            <li className="about-activity">
              <ImPointRight /> Viết content &amp; xây dựng thương hiệu
            </li>
            <li className="about-activity">
              <ImPointRight /> Du lịch và trải nghiệm văn hóa mới
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Code sạch, tư duy rõ, ship đúng người cần."{" "}
          </p>
          <footer className="blockquote-footer">Hứa Thịnh Hưng</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
