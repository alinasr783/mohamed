import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import TextPressure from "../components/TextPressure";
import VariableProximity from "../components/VariableProximity";
import Hyperspeed from '../components/Hyperspeed';
import TargetCursor from '../components/TargetCursor';
import StarBorder from '../components/StarBorder'
import TextTrail from '../components/TextTrail';



import "./css/home.css";

const Home = () => {
  const containerRef = useRef(null);
  const navigate = useNavigate();
  return (
    <div className="home-container">
      <div className="background-animation">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>
      <Hyperspeed />
      <main className="main-content">
        <TargetCursor
          spinDuration={2}
          hideDefaultCursor={true}
          />
        <div className="title-section">
          <h2 className="subtitle">Media Buyer</h2>
          <div style={{ position: "relative", height: "300px" }}>
            <TextPressure
              text="Mohamed"
              flex={true}
              alpha={false}
              stroke={false}
              width={true}
              weight={true}
              italic={true}
              textColor="#ffffff"
              strokeColor="#ff0000"
              minFontSize={36}
            />
          </div>
        </div>
        <p className="description cursor-target">
          I specialize in crafting and executing media strategies that drive tangible results. My approach combines data-driven insights with creative thinking to maximize your brand's visibility and impact
          {/* <div ref={containerRef} style={{ position: "relative" }}>
            <VariableProximity
              label={
                "I specialize in crafting and executing media strategies that drive tangible results. My approach combines data-driven insights with creative thinking to maximize your brand's visibility and impact."
              }
              className={"variable-proximity-demo"}
              fromFontVariationSettings="'wght' 400, 'opsz' 9"
              toFontVariationSettings="'wght' 1000, 'opsz' 40"
              containerRef={containerRef}
              radius={100}
              falloff="linear"
            />
          </div> */}
        </p>

        <div className="cta-buttons">
          <StarBorder
            as="button"
            className="custom-class cursor-target"
            color="cyan"
            speed="5s"
            onClick={() => navigate("/projects")}
          >
            View My Work
          </StarBorder>
          <a className="btn-secondary cursor-target" href="#">
            Get In Touch <span aria-hidden="true">→</span>
          </a>
        </div>
      </main>
    </div>
  );
};

export default Home;
