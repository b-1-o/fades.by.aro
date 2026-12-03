import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Group } from "three";

function createBladeGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-0.13, 0.08);
  shape.lineTo(0.13, 0.08);
  shape.lineTo(0.105, 1.72);
  shape.quadraticCurveTo(0.085, 2.55, 0.012, 3.02);
  shape.quadraticCurveTo(-0.035, 2.6, -0.105, 1.72);
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.075,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.018,
    bevelThickness: 0.018,
    curveSegments: 14,
  });
}

function createTangGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-0.1, 0.08);
  shape.lineTo(0.1, 0.08);
  shape.lineTo(0.075, -0.72);
  shape.quadraticCurveTo(0, -0.82, -0.075, -0.72);
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.09,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.018,
    bevelThickness: 0.018,
  });
}

function ScissorHalf({
  side,
  open,
  onToggle,
}: {
  side: 1 | -1;
  open: boolean;
  onToggle: () => void;
}) {
  const hinge = useRef<Group>(null);
  const blade = useMemo(createBladeGeometry, []);
  const tang = useMemo(createTangGeometry, []);
  const ring = useMemo(() => new THREE.TorusGeometry(0.34, 0.072, 16, 64), []);
  const ringTrim = useMemo(() => new THREE.TorusGeometry(0.255, 0.012, 8, 64), []);

  useFrame((_, delta) => {
    if (!hinge.current) return;
    const target = side * (open ? 0.28 : 0.035);
    hinge.current.rotation.z = THREE.MathUtils.damp(hinge.current.rotation.z, target, 7, delta);
  });

  return (
    <group
      ref={hinge}
      position={[0, 0, side * 0.045]}
      onClick={(event) => {
        event.stopPropagation();
        onToggle();
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "";
      }}
    >
      <mesh geometry={blade} position={[0, 0, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial color="#c9c8bb" metalness={0.94} roughness={0.22} clearcoat={0.7} />
      </mesh>
      <mesh position={[-0.028, 1.42, 0.088]} castShadow>
        <boxGeometry args={[0.009, 2.55, 0.009]} />
        <meshStandardMaterial color="#f0dfb4" metalness={1} roughness={0.16} />
      </mesh>
      <mesh geometry={tang} position={[0, 0, 0.005]} castShadow>
        <meshPhysicalMaterial color="#8b8d81" metalness={0.88} roughness={0.28} clearcoat={0.45} />
      </mesh>
      <mesh geometry={ring} position={[0, -1.035, 0.06]} castShadow>
        <meshPhysicalMaterial color="#343b2b" metalness={0.72} roughness={0.24} clearcoat={0.9} />
      </mesh>
      <mesh geometry={ringTrim} position={[0, -1.035, 0.092]}>
        <meshStandardMaterial color="#c3a66a" metalness={0.95} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.46, 0.095]}>
        <boxGeometry args={[0.045, 0.26, 0.018]} />
        <meshStandardMaterial color="#b79a5d" metalness={0.9} roughness={0.24} />
      </mesh>
      <mesh position={[0, -1.035, 0.01]}>
        <cylinderGeometry args={[0.12, 0.12, 0.05, 32]} />
        <meshStandardMaterial color="#9b8253" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}

function Clipper({ onToggle }: { onToggle: () => void }) {
  const bodyGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    const w = 0.32;
    const h = 0.62;
    const r = 0.15;
    shape.moveTo(-w + r, -h);
    shape.lineTo(w - r, -h);
    shape.quadraticCurveTo(w, -h, w, -h + r);
    shape.lineTo(w, h - r);
    shape.quadraticCurveTo(w, h, w - r, h);
    shape.lineTo(-w + r, h);
    shape.quadraticCurveTo(-w, h, -w, h - r);
    shape.lineTo(-w, -h + r);
    shape.quadraticCurveTo(-w, -h, -w + r, -h);
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.35,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.055,
      bevelThickness: 0.055,
      curveSegments: 12,
    });
  }, []);

  return (
    <group
      position={[1.37, -0.77, 0.02]}
      rotation={[0.12, -0.18, -0.16]}
      scale={0.83}
      onClick={(event) => {
        event.stopPropagation();
        onToggle();
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "";
      }}
    >
      <mesh geometry={bodyGeometry} position={[0, 0, -0.175]} castShadow receiveShadow>
        <meshPhysicalMaterial color="#414a30" metalness={0.48} roughness={0.28} clearcoat={0.8} />
      </mesh>
      <mesh position={[0, 0.64, 0.025]} castShadow>
        <boxGeometry args={[0.76, 0.17, 0.48]} />
        <meshPhysicalMaterial color="#c5c5b8" metalness={0.95} roughness={0.24} clearcoat={0.7} />
      </mesh>
      {Array.from({ length: 9 }).map((_, index) => (
        <mesh key={index} position={[-0.32 + index * 0.08, 0.77, 0.03]}>
          <boxGeometry args={[0.025, 0.13, 0.18]} />
          <meshStandardMaterial color="#dedacb" metalness={0.92} roughness={0.22} />
        </mesh>
      ))}
      <mesh position={[0, 0.02, 0.205]}>
        <cylinderGeometry args={[0.115, 0.115, 0.035, 40]} />
        <meshPhysicalMaterial color="#c3a66a" metalness={0.95} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.02, 0.227]}>
        <circleGeometry args={[0.057, 32]} />
        <meshStandardMaterial color="#272d20" metalness={0.4} roughness={0.32} />
      </mesh>
      <mesh position={[-0.29, -0.02, 0.03]}>
        <boxGeometry args={[0.025, 0.82, 0.025]} />
        <meshStandardMaterial color="#b79a5d" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0.29, -0.02, 0.03]}>
        <boxGeometry args={[0.025, 0.82, 0.025]} />
        <meshStandardMaterial color="#b79a5d" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.4, 0.205]}>
        <boxGeometry args={[0.22, 0.025, 0.025]} />
        <meshStandardMaterial color="#d0b77a" metalness={0.9} roughness={0.23} />
      </mesh>
    </group>
  );
}

function ToolModel({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const rig = useRef<Group>(null);
  useFrame((state, delta) => {
    if (!rig.current) return;
    const targetY = state.pointer.x * 0.19;
    const targetX = -state.pointer.y * 0.12;
    rig.current.rotation.y = THREE.MathUtils.damp(rig.current.rotation.y, targetY, 3.4, delta);
    rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, targetX + 0.04, 3.4, delta);
  });

  return (
    <>
      <group ref={rig}>
        <group position={[-0.67, -0.1, 0.14]} scale={0.78}>
          <ScissorHalf side={-1} open={open} onToggle={onToggle} />
          <ScissorHalf side={1} open={open} onToggle={onToggle} />
          <mesh position={[0, 0, 0.18]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.145, 0.145, 0.12, 48]} />
            <meshPhysicalMaterial color="#d0b77a" metalness={1} roughness={0.18} clearcoat={1} />
          </mesh>
          <mesh position={[0, 0, 0.25]}>
            <circleGeometry args={[0.07, 40]} />
            <meshStandardMaterial color="#3b402c" metalness={0.7} roughness={0.25} />
          </mesh>
        </group>
        <Clipper onToggle={onToggle} />
      </group>
      <mesh position={[0, -1.58, -0.34]} receiveShadow>
        <boxGeometry args={[4.5, 0.18, 1.28]} />
        <meshStandardMaterial color="#66482d" roughness={0.74} />
      </mesh>
      <mesh position={[0, -1.475, 0.31]}>
        <boxGeometry args={[4.32, 0.018, 0.025]} />
        <meshStandardMaterial color="#a9824e" metalness={0.24} roughness={0.65} />
      </mesh>
      {[-1.55, -0.95, -0.35, 0.25, 0.85, 1.45].map((x, index) => (
        <mesh key={index} position={[x, -1.474, -0.12 + (index % 2) * 0.17]}>
          <boxGeometry args={[0.48, 0.009, 0.008]} />
          <meshStandardMaterial color={index % 2 ? "#8b6842" : "#493622"} roughness={0.8} />
        </mesh>
      ))}
    </>
  );
}

export default function BarberToolsScene() {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen((value) => !value);

  return (
    <div className="scissors-stage" aria-label="Interactive 3D barber tools">
      <div className="scissors-stage-label">
        <span>THE TOOLS OF THE TRADE</span>
        <span>ARO · EST. 25 YEARS</span>
      </div>
      <Canvas
        className="scissors-canvas"
        camera={{ position: [0, 0, 9.4], fov: 38 }}
        dpr={[1, 1.4]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        fallback={<div className="scene-fallback">INTERACTIVE 3D VIEWER NOT AVAILABLE IN THIS BROWSER</div>}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[-3, 5, 6]} intensity={2.4} color="#fff0d1" />
        <pointLight position={[3, 0, 4]} intensity={36} distance={10} color="#c1a66b" />
        <pointLight position={[-4, -1, -2]} intensity={18} distance={9} color="#69764b" />
        <ToolModel open={open} onToggle={toggle} />
      </Canvas>
      <span className="scissors-stage-hint">MOVE TO ROTATE · CLICK THE TOOLS</span>
      <button className="scissors-control" type="button" onClick={toggle} aria-pressed={open}>
        <span className="scissors-control-dot" />
        {open ? "CLOSE THE SCISSORS" : "OPEN THE SCISSORS"}
      </button>
      <div className="scissors-stage-footer">
        <span>STAINLESS STEEL / BRASS DETAIL</span>
        <span>01 — 3D OBJECT STUDY</span>
      </div>
    </div>
  );
}
