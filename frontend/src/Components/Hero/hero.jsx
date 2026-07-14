import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { Link } from "react-scroll";
import AtomScene from "./AtomScene";
import {
  EffectComposer,
  Bloom,
} from "@react-three/postprocessing";
import "./hero.css";

export default function Hero() {
  const isMobile = window.innerWidth <= 768;
  return (
    <section className="hero">
      <div className="hero-left">
        <span className="eyebrow">DATA. STRATEGY. IMPACT.</span>

        <h1>
          Precision
          <br />
          Intelligence.
          <br />
          </h1>
          <h1 id="golden-h1">
          Limitless
          <br />
          Potential.
        </h1>

        <div className="hero-line" />

        <p>
          We turn complex data into clear direction and powerful outcomes for
          your business.
        </p>

        <div className="buttons">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="btn-primary"
            onClick={() => window.open("https://forms.gle/pGgyLftxGDAPm2GHA", "_blank")}
          >
            Start Your Project →
          </motion.button>

          <Link to="portfolio" smooth duration={500} offset={-90}>
            <button className="btn-secondary">
              ▶ View Portfolio
            </button>
          </Link>
        </div>

        <div className="stats">
          <div className="stat">
            <h2>50+</h2>
            <span>Projects Delivered</span>
          </div>

          <div className="stat-divider" />

          <div className="stat">
            <h2>30+</h2>
            <span>Happy Clients</span>
          </div>

          <div className="stat-divider" />

          <div className="stat">
            <h2>98%</h2>
            <span>Success Rate</span>
          </div>
        </div>
      </div>
      {!isMobile && (
      <div className="hero-right">
        <Canvas
          camera={{
            position: [0, 0, 8],
            fov: 40,
          }}
          gl={{
            antialias: true,
            alpha: true,
          }}
          onCreated={({ gl, scene }) => {
            gl.setClearColor(0x000000, 0);
            scene.background = null;
          }}
        >
          <ambientLight intensity={0.25} />

          <directionalLight
            position={[8, 6, 6]}
            intensity={3.2}
            color="#ffffff"
          />

          <pointLight
            position={[0, 2, 6]}
            intensity={2.5}
            color="#ffffff"
          />

          <AtomScene />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.08}
            autoRotate={false}
          />
          <EffectComposer multisampling={2}>
            <Bloom
              intensity={0.35}
              luminanceThreshold={0.65}
              luminanceSmoothing={0.85}
              mipmapBlur
            />
          </EffectComposer>
        </Canvas>
      </div>
      )}
    </section>
  );
}