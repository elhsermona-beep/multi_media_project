import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Bounds, Center, Html, OrbitControls, useGLTF } from "@react-three/drei";

function LandmarkModel({ url, autoRotate, zoomBoost, onHoverChange }) {
  const { scene } = useGLTF(url);
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (groupRef.current && autoRotate && !hovered) {
      groupRef.current.rotation.y += delta * 0.45;
    }
  });

  const baseScale = zoomBoost ? 1.25 : 1;

  return (
    <group
      ref={groupRef}
      scale={hovered ? baseScale * 1.06 : baseScale}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        onHoverChange(true);
      }}
      onPointerOut={() => {
        setHovered(false);
        onHoverChange(false);
      }}
    >
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

export default function ModelViewer({ modelPath, fallbackImage, title }) {
  const containerRef = useRef(null);
  const [hasModelFile, setHasModelFile] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoomBoost, setZoomBoost] = useState(false);
  const [showTip, setShowTip] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (!modelPath) {
      setHasModelFile(false);
      return;
    }
    fetch(modelPath)
      .then((res) => {
        const type = res.headers.get("content-type") || "";
        if (!cancelled) {
          setHasModelFile(res.ok && !type.includes("text/html"));
        }
      })
      .catch(() => {
        if (!cancelled) setHasModelFile(false);
      });
    return () => {
      cancelled = true;
    };
  }, [modelPath]);

  const handleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  return (
    <div ref={containerRef} className="viewer-box">
      <button
        type="button"
        className="viewer-info-btn"
        aria-label="3D controls info"
        onClick={() => setShowTip(!showTip)}
      >
        i
      </button>

      {showTip && (
        <div className="viewer-tooltip">
          {hovered ? `Inspecting ${title}` : "Drag to spin • Scroll to zoom • Hover to pause"}
        </div>
      )}

      <div className="viewer-stage">
        {hasModelFile ? (
          <Canvas camera={{ position: [0, 1.5, 4], fov: 45 }}>
            <ambientLight intensity={1.2} />
            <directionalLight position={[5, 8, 5]} intensity={1.5} />
            <directionalLight position={[-5, -3, -5]} intensity={0.5} />
            <Suspense
              fallback={
                <Html center>
                  <p className="viewer-loading">Loading 3D model...</p>
                </Html>
              }
            >
              <Bounds fit clip margin={1.2}>
                <LandmarkModel
                  url={modelPath}
                  autoRotate={autoRotate}
                  zoomBoost={zoomBoost}
                  onHoverChange={setHovered}
                />
              </Bounds>
            </Suspense>
            <OrbitControls makeDefault enableZoom />
          </Canvas>
        ) : (
          <div className="viewer-placeholder">
            {fallbackImage && <img src={fallbackImage} alt={title} />}
            <p>Add <code>{modelPath}</code> in <code>public/models/</code> to view in 3D</p>
          </div>
        )}
      </div>

      <div className="viewer-controls">
        <button type="button" className="viewer-btn" onClick={handleFullscreen}>
          Fullscreen
        </button>
        <button
          type="button"
          className="viewer-btn"
          onClick={() => setAutoRotate(!autoRotate)}
        >
          {autoRotate ? "Rotate: On" : "Rotate: Off"}
        </button>
        <button
          type="button"
          className="viewer-btn"
          onClick={() => setZoomBoost(!zoomBoost)}
        >
          {zoomBoost ? "Reset Zoom" : "Zoom"}
        </button>
      </div>
    </div>
  );
}