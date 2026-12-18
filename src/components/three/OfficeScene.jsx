import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import Avatar3D from './Avatar3D';

function LowPolyPlant({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.32, 0.22, 0.56, 8]} />
        <meshStandardMaterial color="#e07a5f" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 0.06, 8]} />
        <meshStandardMaterial color="#3e2723" roughness={1} />
      </mesh>
      <mesh position={[0, 0.92, 0]} castShadow>
        <dodecahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial color="#22c55e" roughness={0.7} flatShading />
      </mesh>
      <mesh position={[-0.22, 0.8, 0.15]} castShadow>
        <dodecahedronGeometry args={[0.26, 0]} />
        <meshStandardMaterial color="#16a34a" roughness={0.7} flatShading />
      </mesh>
      <mesh position={[0.22, 0.98, -0.12]} castShadow>
        <dodecahedronGeometry args={[0.27, 0]} />
        <meshStandardMaterial color="#4ade80" roughness={0.7} flatShading />
      </mesh>
    </group>
  );
}

function PendantLight({ position, color = '#fef08a' }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 1.3, 6]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
      <mesh position={[0, 0, 0]} castShadow>
        <coneGeometry args={[0.36, 0.28, 12]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.3} />
      </mesh>
      <mesh position={[0, -0.11, 0]}>
        <sphereGeometry args={[0.11, 10, 10]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.6} />
      </mesh>
    </group>
  );
}

function WallPoster({ position, rotation = [0, 0, 0], accent = '#38bdf8', frameColor = '#1e293b' }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow>
        <boxGeometry args={[1.35, 1.75, 0.06]} />
        <meshStandardMaterial color={frameColor} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.035]}>
        <planeGeometry args={[1.15, 1.55]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.8} />
      </mesh>
      {/* Geometric poster art */}
      <mesh position={[0, 0.25, 0.04]}>
        <planeGeometry args={[0.85, 0.62]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[-0.18, -0.25, 0.04]}>
        <planeGeometry args={[0.48, 0.1]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      <mesh position={[0.05, -0.42, 0.04]}>
        <planeGeometry args={[0.72, 0.08]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>
    </group>
  );
}

function Bookshelf({ position, rotation = [0, 0, 0], hasTrophy = false }) {
  const bookColors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#06b6d4'];
  return (
    <group position={position} rotation={rotation}>
      {/* Frame */}
      <mesh position={[0, 1.15, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.55, 2.3, 2.2]} />
        <meshStandardMaterial color="#78350f" roughness={0.65} />
      </mesh>
      {/* Shelf recesses */}
      {[0.45, 1.05, 1.65].map((y, idx) => (
        <group key={idx} position={[0.06, y, 0]}>
          <mesh>
            <boxGeometry args={[0.46, 0.48, 2.02]} />
            <meshStandardMaterial color="#451a03" roughness={0.8} />
          </mesh>
          {/* Books */}
          {[-0.72, -0.56, -0.4, -0.22, 0.35, 0.52, 0.68].map((bz, bIdx) => (
            <mesh key={bIdx} position={[0.05, -0.05, bz]} castShadow>
              <boxGeometry args={[0.32, 0.34 + (bIdx % 2) * 0.06, 0.11]} />
              <meshStandardMaterial color={bookColors[(idx + bIdx) % bookColors.length]} />
            </mesh>
          ))}
        </group>
      ))}
      {/* Golden Trophy on top if Boss room */}
      {hasTrophy && (
        <group position={[0.05, 2.42, 0]}>
          <mesh position={[0, -0.06, 0]} castShadow>
            <boxGeometry args={[0.24, 0.12, 0.24]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          <mesh position={[0, 0.12, 0]} castShadow>
            <cylinderGeometry args={[0.14, 0.06, 0.28, 10]} />
            <meshStandardMaterial color="#fbbf24" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      )}
    </group>
  );
}

function WorkstationDesk({ position, isPlayerDesk = false, showPrompt = false, isTyping = false }) {
  const screenGlowRef = useRef();
  const screenGlowRef2 = useRef();

  useFrame(({ clock }) => {
    if (isPlayerDesk && isTyping) {
      const pulse = 0.75 + Math.sin(clock.getElapsedTime() * 8) * 0.18;
      if (screenGlowRef.current) screenGlowRef.current.emissiveIntensity = pulse;
      if (screenGlowRef2.current) screenGlowRef2.current.emissiveIntensity = pulse * 0.9;
    } else if (isPlayerDesk) {
      if (screenGlowRef.current) screenGlowRef.current.emissiveIntensity = 0.55;
      if (screenGlowRef2.current) screenGlowRef2.current.emissiveIntensity = 0.45;
    }
  });

  return (
    <group position={position}>
      {/* Desk Top (warm oak edge + matte white surface) */}
      <mesh position={[0, 0.78, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.85, 0.1, 1.32]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.45} />
      </mesh>
      {/* Acoustic Front Privacy Panel */}
      <mesh position={[0, 1.06, -0.62]} castShadow>
        <boxGeometry args={[2.75, 0.46, 0.06]} />
        <meshStandardMaterial color={isPlayerDesk ? '#4f46e5' : '#64748b'} roughness={0.9} />
      </mesh>
      {/* Desk Legs */}
      {[
        [-1.25, 0.38, -0.52],
        [1.25, 0.38, -0.52],
        [-1.25, 0.38, 0.52],
        [1.25, 0.38, 0.52],
      ].map((pos, i) => (
        <mesh key={i} position={pos} castShadow>
          <boxGeometry args={[0.1, 0.76, 0.1]} />
          <meshStandardMaterial color="#334155" metalness={0.35} roughness={0.45} />
        </mesh>
      ))}

      {/* Dual Monitors */}
      <group position={[0, 0.83, -0.25]}>
        <mesh position={[0, 0.16, 0]} castShadow>
          <boxGeometry args={[0.12, 0.32, 0.1]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0, 0.02, 0.05]}>
          <boxGeometry args={[0.45, 0.04, 0.25]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        {/* Left Monitor (IDE Screen) */}
        <group position={[-0.46, 0.44, 0.04]} rotation={[0, 0.16, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.84, 0.52, 0.05]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <planeGeometry args={[0.76, 0.44]} />
            <meshStandardMaterial
              ref={screenGlowRef}
              color={isPlayerDesk ? '#0c4a6e' : '#1e293b'}
              emissive={isPlayerDesk ? '#0ea5e9' : '#334155'}
              emissiveIntensity={isPlayerDesk ? 0.55 : 0.25}
            />
          </mesh>
          {/* Procedural Code Bars on Screen */}
          {isPlayerDesk && (
            <group position={[-0.12, 0.04, 0.035]}>
              <mesh position={[0, 0.1, 0]}>
                <planeGeometry args={[0.38, 0.04]} />
                <meshBasicMaterial color="#38bdf8" />
              </mesh>
              <mesh position={[0.08, 0.02, 0]}>
                <planeGeometry args={[0.46, 0.035]} />
                <meshBasicMaterial color="#4ade80" />
              </mesh>
              <mesh position={[0.02, -0.06, 0]}>
                <planeGeometry args={[0.32, 0.035]} />
                <meshBasicMaterial color="#f472b6" />
              </mesh>
            </group>
          )}
        </group>

        {/* Right Monitor (Terminal / Preview) */}
        <group position={[0.46, 0.44, 0.04]} rotation={[0, -0.16, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.84, 0.52, 0.05]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <planeGeometry args={[0.76, 0.44]} />
            <meshStandardMaterial
              ref={screenGlowRef2}
              color={isPlayerDesk ? '#1e1b4b' : '#1e293b'}
              emissive={isPlayerDesk ? '#6366f1' : '#334155'}
              emissiveIntensity={isPlayerDesk ? 0.45 : 0.2}
            />
          </mesh>
        </group>
      </group>

      {/* Desk Mat, Mechanical Keyboard & Mouse */}
      <mesh position={[0.08, 0.835, 0.26]}>
        <boxGeometry args={[1.15, 0.012, 0.44]} />
        <meshStandardMaterial color="#1e293b" roughness={0.9} />
      </mesh>
      <mesh position={[-0.1, 0.855, 0.25]} castShadow>
        <boxGeometry args={[0.68, 0.03, 0.24]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      <mesh position={[0.44, 0.855, 0.25]} castShadow>
        <boxGeometry args={[0.12, 0.04, 0.18]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.35} />
      </mesh>

      {/* Desk Lamp */}
      <group position={[1.12, 0.83, -0.35]}>
        <mesh position={[0, 0.03, 0]}>
          <cylinderGeometry args={[0.12, 0.14, 0.05, 10]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0, 0.26, 0]} rotation={[0.2, 0, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.48, 8]} />
          <meshStandardMaterial color="#475569" />
        </mesh>
        <mesh position={[0, 0.48, 0.12]} rotation={[0.5, 0, 0]}>
          <coneGeometry args={[0.12, 0.18, 10]} />
          <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.5} />
        </mesh>
      </group>

      {/* Coffee Mug */}
      <mesh position={[0.92, 0.91, 0.22]} castShadow>
        <cylinderGeometry args={[0.07, 0.06, 0.14, 10]} />
        <meshStandardMaterial color={isPlayerDesk ? '#f59e0b' : '#ec4899'} />
      </mesh>

      {/* PC Tower with RGB strip */}
      <mesh position={[-1.12, 1.04, 0]} castShadow>
        <boxGeometry args={[0.28, 0.48, 0.52]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
      <mesh position={[-1.12, 1.04, 0.265]}>
        <boxGeometry args={[0.04, 0.38, 0.01]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.95} />
      </mesh>

      {/* Ergonomic Chair */}
      <group position={[0, 0, 0.95]}>
        <mesh position={[0, 0.44, 0]} castShadow>
          <boxGeometry args={[0.58, 0.09, 0.56]} />
          <meshStandardMaterial color={isPlayerDesk ? '#4f46e5' : '#475569'} />
        </mesh>
        <mesh position={[0, 0.84, 0.25]} castShadow>
          <boxGeometry args={[0.54, 0.72, 0.09]} />
          <meshStandardMaterial color={isPlayerDesk ? '#4338ca' : '#334155'} />
        </mesh>
        {/* Armrests */}
        <mesh position={[-0.29, 0.62, 0.02]} castShadow>
          <boxGeometry args={[0.06, 0.05, 0.34]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
        <mesh position={[0.29, 0.62, 0.02]} castShadow>
          <boxGeometry args={[0.06, 0.05, 0.34]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.44, 8]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0, 0.04, 0]}>
          <cylinderGeometry args={[0.32, 0.32, 0.06, 5]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
      </group>

      {isPlayerDesk && !isTyping && (
        <Html position={[0, 1.95, -0.2]} center distanceFactor={11} zIndexRange={[10, 0]}>
          <div className="pointer-events-none flex flex-col items-center gap-1 whitespace-nowrap">
            <div className="px-2.5 py-0.5 rounded-full bg-indigo-950/85 border border-indigo-400/40 text-[11px] font-bold text-indigo-200 shadow">
              💻 Workstation Kamu
            </div>
            {showPrompt && (
              <div className="animate-bounce px-3 py-1 rounded-lg bg-amber-400 text-slate-950 font-extrabold text-xs shadow-xl border-2 border-white">
                [E] Duduk & Kerjakan Task
              </div>
            )}
          </div>
        </Html>
      )}
    </group>
  );
}

function CoffeeSteam() {
  const puff1 = useRef();
  const puff2 = useRef();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (puff1.current) {
      const p1 = (t * 0.7) % 1;
      puff1.current.position.y = 0.22 + p1 * 0.45;
      puff1.current.scale.setScalar(0.6 + p1 * 0.7);
      puff1.current.material.opacity = (1 - p1) * 0.45;
    }
    if (puff2.current) {
      const p2 = (t * 0.7 + 0.5) % 1;
      puff2.current.position.y = 0.22 + p2 * 0.45;
      puff2.current.scale.setScalar(0.6 + p2 * 0.7);
      puff2.current.material.opacity = (1 - p2) * 0.45;
    }
  });
  return (
    <group position={[0, 0.12, 0.18]}>
      <mesh ref={puff1}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.4} />
      </mesh>
      <mesh ref={puff2} position={[0.04, 0.1, 0]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

function ServerRack({ position, serverAlert }) {
  const ledRef = useRef();
  useFrame(({ clock }) => {
    if (ledRef.current) {
      const t = clock.getElapsedTime();
      const intensity = serverAlert
        ? 0.5 + Math.abs(Math.sin(t * 10)) * 2.2
        : 0.65 + Math.sin(t * 3) * 0.3;
      ledRef.current.emissiveIntensity = intensity;
    }
  });

  return (
    <group position={position}>
      <mesh position={[0, 1.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.98, 2.4, 0.88]} />
        <meshStandardMaterial color="#0f172a" roughness={0.35} metalness={0.55} />
      </mesh>
      {/* Glass front tint */}
      <mesh position={[0, 1.2, 0.45]}>
        <boxGeometry args={[0.84, 2.15, 0.02]} />
        <meshStandardMaterial color="#1e293b" transparent opacity={0.4} roughness={0.1} />
      </mesh>
      {/* Blinking server LEDs */}
      <mesh position={[0, 1.35, 0.43]}>
        <boxGeometry args={[0.72, 1.55, 0.02]} />
        <meshStandardMaterial
          ref={ledRef}
          color={serverAlert ? '#ef4444' : '#10b981'}
          emissive={serverAlert ? '#ef4444' : '#22d3ee'}
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
}

function WindowPanel({ position, rotation = [0, 0, 0], width = 3.2, height = 2.4 }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Outer Black Aluminum Frame */}
      <mesh>
        <boxGeometry args={[width + 0.18, height + 0.18, 0.12]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} />
      </mesh>
      {/* Bright Sky Glass */}
      <mesh position={[0, 0, 0.01]}>
        <boxGeometry args={[width, height, 0.08]} />
        <meshStandardMaterial
          color="#bae6fd"
          emissive="#7dd3fc"
          emissiveIntensity={0.42}
          roughness={0.15}
        />
      </mesh>
      {/* Window Mullion Bars */}
      <mesh position={[0, 0, 0.07]}>
        <boxGeometry args={[0.08, height, 0.04]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
      <mesh position={[0, 0.2, 0.07]}>
        <boxGeometry args={[width, 0.07, 0.04]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
    </group>
  );
}

export default function OfficeScene({
  phase,
  playerName,
  shirtColor,
  playerPosRef,
  playerRotRef,
  isMoving,
  isSittingAtPc,
  isGettingCoffee,
  nearestInteractable,
  serverAlert,
  careerRank,
}) {
  const playerAvatarGroupRef = useRef();

  useFrame((_, delta) => {
    if (!playerAvatarGroupRef.current || !playerPosRef.current) return;
    const lerpSpeed = Math.min(1, delta * 14);

    if (isSittingAtPc) {
      // Smoothly position player onto the ergonomic chair facing the dual monitors
      playerAvatarGroupRef.current.position.x = THREE.MathUtils.lerp(
        playerAvatarGroupRef.current.position.x,
        -5.5,
        lerpSpeed
      );
      playerAvatarGroupRef.current.position.z = THREE.MathUtils.lerp(
        playerAvatarGroupRef.current.position.z,
        -3.2,
        lerpSpeed
      );
      // Shortest angular interpolation toward Math.PI (facing -Z monitors)
      let curRot = playerAvatarGroupRef.current.rotation.y;
      let diff = Math.PI - curRot;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      playerAvatarGroupRef.current.rotation.y = curRot + diff * lerpSpeed;
    } else if (isGettingCoffee) {
      // Position player neatly in front of Espresso Machine facing +Z
      playerAvatarGroupRef.current.position.x = THREE.MathUtils.lerp(
        playerAvatarGroupRef.current.position.x,
        7.1,
        lerpSpeed
      );
      playerAvatarGroupRef.current.position.z = THREE.MathUtils.lerp(
        playerAvatarGroupRef.current.position.z,
        5.42,
        lerpSpeed
      );
      let curRot = playerAvatarGroupRef.current.rotation.y;
      let diff = 0 - curRot;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      playerAvatarGroupRef.current.rotation.y = curRot + diff * lerpSpeed;
    } else {
      playerAvatarGroupRef.current.position.set(
        playerPosRef.current.x,
        0,
        playerPosRef.current.z
      );
      playerAvatarGroupRef.current.rotation.y = playerRotRef.current;
    }
  });

  const isEnclosedPlaying = phase === 'playing';

  return (
    <group>
      {/* Background & Interior Atmosphere */}
      <color attach="background" args={['#bae6fd']} />
      <fog attach="fog" args={['#dbeafe', 26, 56]} />

      {/* Crisp Interior Studio Lighting */}
      <ambientLight intensity={0.82} color="#f8fafc" />
      <hemisphereLight intensity={0.6} color="#ffffff" groundColor="#cbd5e1" />
      <directionalLight
        position={[10, 14, 8]}
        intensity={1.15}
        color="#fffbeb"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        shadow-camera-near={1}
        shadow-camera-far={40}
        shadow-bias={-0.0005}
      />
      {/* Warm indoor fill lights */}
      <pointLight position={[-5.5, 4.2, -2.5]} intensity={1.8} distance={12} color="#e0f2fe" />
      <pointLight position={[7.0, 4.2, -5.0]} intensity={1.8} distance={11} color="#fef3c7" />
      <pointLight position={[6.5, 4.2, 5.5]} intensity={1.8} distance={11} color="#ccfbf1" />

      {/* Alert Red Point Light during Server Emergency */}
      {serverAlert && (
        <pointLight position={[-9.5, 2.8, -7.5]} color="#ef4444" intensity={6} distance={10} />
      )}

      {/* === POLISHED MODERN FLOOR === */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[24, 20]} />
        <meshStandardMaterial color="#e9dfd3" roughness={0.78} />
      </mesh>
      {/* Subtle Light Wood Plank Strips */}
      {[-9, -6, -3, 0, 3, 6, 9].map((xPos, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[xPos, 0.003, 0]} receiveShadow>
          <planeGeometry args={[0.04, 20]} />
          <meshStandardMaterial color="#d6c8b8" roughness={0.9} />
        </mesh>
      ))}
      {[-7.5, -5, -2.5, 0, 2.5, 5, 7.5].map((zPos, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.003, zPos]} receiveShadow>
          <planeGeometry args={[24, 0.04]} />
          <meshStandardMaterial color="#d6c8b8" roughness={0.9} />
        </mesh>
      ))}

      {/* Zone Rugs */}
      {/* Work Area Rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-5.5, 0.01, -2.2]} receiveShadow>
        <planeGeometry args={[5.6, 7.4]} />
        <meshStandardMaterial color="#dbeafe" roughness={0.95} />
      </mesh>
      {/* Mentor Lounge Rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-4.2, 0.01, 4.9]} receiveShadow>
        <planeGeometry args={[7.8, 5.4]} />
        <meshStandardMaterial color="#d1fae5" roughness={0.95} />
      </mesh>
      {/* Boss Executive Rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[7.0, 0.01, -5.0]} receiveShadow>
        <planeGeometry args={[7.6, 7.6]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.95} />
      </mesh>
      {/* Pantry Floor Tile */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[7.4, 0.01, 5.2]} receiveShadow>
        <planeGeometry args={[7.8, 7.0]} />
        <meshStandardMaterial color="#ccfbf1" roughness={0.65} />
      </mesh>

      {/* === 4 FULLY ENCLOSED MODERN OFFICE WALLS (Height: 5.2m) === */}
      {/* North Wall (z = -10) */}
      <mesh position={[0, 2.6, -10]} receiveShadow castShadow>
        <boxGeometry args={[24.4, 5.2, 0.36]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.8} />
      </mesh>
      {/* North Panoramic Windows */}
      {[-5.5, -1.2, 5.8, 9.5].map((wx, idx) => (
        <WindowPanel key={idx} position={[wx, 2.75, -9.8]} width={3.0} height={2.3} />
      ))}

      {/* South Wall (z = +10) — FULLY CLOSED with Windows & Double Glass Entrance Door */}
      <mesh position={[0, 2.6, 10]} receiveShadow castShadow>
        <boxGeometry args={[24.4, 5.2, 0.36]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.8} />
      </mesh>
      {/* South Windows */}
      <WindowPanel position={[-7.8, 2.75, 9.8]} width={4.2} height={2.3} />
      <WindowPanel position={[7.8, 2.75, 9.8]} width={4.2} height={2.3} />
      {/* Double Glass Entrance Door Center */}
      <group position={[0, 0, 9.78]}>
        <mesh position={[0, 1.55, 0]}>
          <boxGeometry args={[3.4, 3.1, 0.14]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0, 1.5, 0.02]}>
          <boxGeometry args={[3.1, 2.9, 0.08]} />
          <meshStandardMaterial color="#93c5fd" transparent opacity={0.45} roughness={0.1} />
        </mesh>
        {/* Center door seam & handles */}
        <mesh position={[0, 1.5, 0.08]}>
          <boxGeometry args={[0.08, 2.9, 0.04]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        <mesh position={[-0.2, 1.3, 0.1]}>
          <boxGeometry args={[0.06, 0.55, 0.06]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.7} />
        </mesh>
        <mesh position={[0.2, 1.3, 0.1]}>
          <boxGeometry args={[0.06, 0.55, 0.06]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.7} />
        </mesh>
        {/* DEVLIFE TECH Lobby Sign */}
        <mesh position={[0, 3.55, -0.02]}>
          <boxGeometry args={[4.2, 0.65, 0.12]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0, 3.55, 0.05]}>
          <planeGeometry args={[3.8, 0.44]} />
          <meshStandardMaterial color="#4f46e5" emissive="#4f46e5" emissiveIntensity={0.4} />
        </mesh>
      </group>

      {/* West Wall (x = -12) */}
      <mesh position={[-12, 2.6, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.36, 5.2, 20.4]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.8} />
      </mesh>
      {/* East Wall (x = +12) */}
      <mesh position={[12, 2.6, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.36, 5.2, 20.4]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.8} />
      </mesh>

      {/* Wall Baseboards */}
      <mesh position={[0, 0.1, -9.81]}>
        <boxGeometry args={[24, 0.2, 0.05]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      <mesh position={[0, 0.1, 9.81]}>
        <boxGeometry args={[24, 0.2, 0.05]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      <mesh position={[-11.81, 0.1, 0]}>
        <boxGeometry args={[0.05, 0.2, 20]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      <mesh position={[11.81, 0.1, 0]}>
        <boxGeometry args={[0.05, 0.2, 20]} />
        <meshStandardMaterial color="#334155" />
      </mesh>

      {/* Decorative Wall Posters & AC Units */}
      <WallPoster position={[-11.78, 2.7, -3.2]} rotation={[0, Math.PI / 2, 0]} accent="#6366f1" />
      <WallPoster position={[-11.78, 2.7, -0.5]} rotation={[0, Math.PI / 2, 0]} accent="#10b981" />
      <WallPoster position={[-11.78, 2.7, 7.2]} rotation={[0, Math.PI / 2, 0]} accent="#f59e0b" />
      <WallPoster position={[11.78, 2.8, 2.2]} rotation={[0, -Math.PI / 2, 0]} accent="#ec4899" />

      {/* Wall AC Unit */}
      <mesh position={[-3.3, 4.15, -9.7]} castShadow>
        <boxGeometry args={[1.8, 0.48, 0.35]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.3} />
      </mesh>

      {/* === FULL MODERN CEILING (Enclosed during gameplay; hidden only from Start/Ending top orbit) === */}
      <group visible={isEnclosedPlaying}>
        {/* Main Ceiling Slab */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 5.2, 0]}>
          <planeGeometry args={[24.4, 20.4]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.9} side={THREE.DoubleSide} />
        </mesh>
        {/* Warm Wooden Acoustic Ceiling Beams */}
        {[-8, -4, 0, 4, 8].map((bx, i) => (
          <mesh key={i} position={[bx, 5.02, 0]}>
            <boxGeometry args={[0.35, 0.32, 20]} />
            <meshStandardMaterial color="#92400e" roughness={0.7} />
          </mesh>
        ))}
        {/* Recessed Ceiling LED Light Panels */}
        {[
          [-5.5, 5.15, -2.5],
          [-5.5, 5.15, 4.5],
          [6.8, 5.15, -5.0],
          [6.8, 5.15, 5.0],
          [0, 5.15, 0],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <boxGeometry args={[2.2, 0.06, 0.9]} />
            <meshStandardMaterial color="#ffffff" emissive="#e0f2fe" emissiveIntensity={1.4} />
          </mesh>
        ))}
        {/* Hanging Pendant Lights */}
        <PendantLight position={[-5.5, 4.2, -4.1]} />
        <PendantLight position={[-2.1, 4.1, 4.5]} />
        <PendantLight position={[5.2, 4.0, 3.3]} color="#fde68a" />
      </group>

      {/* === BOSS OFFICE GLASS PARTITION WALLS (Floor-to-Ceiling Style) === */}
      <group>
        {/* Top partition segment */}
        <mesh position={[2.0, 2.3, -7.0]} castShadow receiveShadow>
          <boxGeometry args={[0.22, 4.6, 5.6]} />
          <meshStandardMaterial color="#bae6fd" transparent opacity={0.35} roughness={0.15} />
        </mesh>
        <mesh position={[2.0, 0.35, -7.0]} castShadow>
          <boxGeometry args={[0.28, 0.7, 5.6]} />
          <meshStandardMaterial color="#334155" />
        </mesh>

        {/* Bottom partition segment */}
        <mesh position={[2.0, 2.3, -0.6]} castShadow receiveShadow>
          <boxGeometry args={[0.22, 4.6, 0.8]} />
          <meshStandardMaterial color="#bae6fd" transparent opacity={0.35} roughness={0.15} />
        </mesh>
        <mesh position={[2.0, 0.35, -0.6]} castShadow>
          <boxGeometry args={[0.28, 0.7, 0.8]} />
          <meshStandardMaterial color="#334155" />
        </mesh>

        {/* Front partition segment (x = 2.0 to 12.0 at z = -0.3) */}
        <mesh position={[7.0, 2.3, -0.3]} castShadow receiveShadow>
          <boxGeometry args={[10.0, 4.6, 0.22]} />
          <meshStandardMaterial color="#bae6fd" transparent opacity={0.35} roughness={0.15} />
        </mesh>
        <mesh position={[7.0, 0.35, -0.3]} castShadow>
          <boxGeometry args={[10.0, 0.7, 0.28]} />
          <meshStandardMaterial color="#334155" />
        </mesh>

        {/* Doorway Header Beam & Framing */}
        <mesh position={[2.0, 3.65, -2.6]} castShadow>
          <boxGeometry args={[0.32, 1.9, 3.3]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
      </group>

      {/* === AREA KERJA PEMAIN === */}
      <WorkstationDesk
        position={[-5.5, 0, -4.1]}
        isPlayerDesk={true}
        showPrompt={nearestInteractable === 'pc'}
        isTyping={isSittingAtPc}
      />
      <WorkstationDesk position={[-5.5, 0, -0.7]} isPlayerDesk={false} />

      {/* === SERVER RACK CORNER === */}
      <ServerRack position={[-10.4, 0, -8.3]} serverAlert={serverAlert} />
      <ServerRack position={[-9.1, 0, -8.3]} serverAlert={serverAlert} />

      {/* === AREA MENTOR ("Mas Budi") === */}
      <Bookshelf position={[-10.9, 0, 4.8]} />

      {/* Whiteboard */}
      <group position={[-8.1, 0, 5.3]} rotation={[0, 0.35, 0]}>
        <mesh position={[0, 1.45, 0]} castShadow>
          <boxGeometry args={[2.3, 1.45, 0.1]} />
          <meshStandardMaterial color="#f8fafc" />
        </mesh>
        <mesh position={[0, 1.45, 0]} castShadow>
          <boxGeometry args={[2.44, 1.58, 0.06]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        <mesh position={[-0.62, 1.7, 0.06]}>
          <boxGeometry args={[0.38, 0.32, 0.02]} />
          <meshStandardMaterial color="#fde047" />
        </mesh>
        <mesh position={[0.0, 1.7, 0.06]}>
          <boxGeometry args={[0.38, 0.32, 0.02]} />
          <meshStandardMaterial color="#67e8f9" />
        </mesh>
        <mesh position={[0.62, 1.7, 0.06]}>
          <boxGeometry args={[0.38, 0.32, 0.02]} />
          <meshStandardMaterial color="#f9a8d4" />
        </mesh>
        <mesh position={[0, 1.15, 0.06]}>
          <boxGeometry args={[1.6, 0.2, 0.02]} />
          <meshStandardMaterial color="#34d399" />
        </mesh>
        <mesh position={[-0.98, 0.72, 0]}>
          <boxGeometry args={[0.08, 1.44, 0.42]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        <mesh position={[0.98, 0.72, 0]}>
          <boxGeometry args={[0.08, 1.44, 0.42]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
      </group>

      {/* Lounge Sofa with Cushions */}
      <group position={[-2.1, 0, 6.75]}>
        <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.8, 0.42, 1.2]} />
          <meshStandardMaterial color="#10b981" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.65, 0.45]} castShadow>
          <boxGeometry args={[2.8, 0.65, 0.3]} />
          <meshStandardMaterial color="#059669" roughness={0.8} />
        </mesh>
        <mesh position={[-1.28, 0.5, 0]} castShadow>
          <boxGeometry args={[0.25, 0.45, 1.2]} />
          <meshStandardMaterial color="#059669" />
        </mesh>
        <mesh position={[1.28, 0.5, 0]} castShadow>
          <boxGeometry args={[0.25, 0.45, 1.2]} />
          <meshStandardMaterial color="#059669" />
        </mesh>
        {/* Throw Pillows */}
        <mesh position={[-0.85, 0.62, 0.16]} rotation={[0.2, 0.2, 0.1]} castShadow>
          <boxGeometry args={[0.38, 0.34, 0.16]} />
          <meshStandardMaterial color="#fbbf24" />
        </mesh>
        <mesh position={[0.85, 0.62, 0.16]} rotation={[0.2, -0.2, -0.1]} castShadow>
          <boxGeometry args={[0.38, 0.34, 0.16]} />
          <meshStandardMaterial color="#38bdf8" />
        </mesh>
      </group>
      {/* Lounge Low Table */}
      <mesh position={[-2.1, 0.32, 4.45]} castShadow receiveShadow>
        <boxGeometry args={[1.65, 0.1, 0.92]} />
        <meshStandardMaterial color="#b45309" roughness={0.55} />
      </mesh>
      <mesh position={[-2.1, 0.16, 4.45]} castShadow>
        <boxGeometry args={[1.2, 0.28, 0.6]} />
        <meshStandardMaterial color="#334155" />
      </mesh>

      {/* === RUANG ATASAN ("Pak Boss") === */}
      {/* Wood Slat Executive Accent Wall */}
      <group position={[7.2, 2.6, -9.75]}>
        {[-2.4, -1.8, -1.2, -0.6, 0, 0.6, 1.2, 1.8, 2.4].map((sx, idx) => (
          <mesh key={idx} position={[sx, 0, 0]}>
            <boxGeometry args={[0.22, 4.8, 0.1]} />
            <meshStandardMaterial color="#78350f" roughness={0.6} />
          </mesh>
        ))}
      </group>

      {/* Trophy Bookshelf */}
      <Bookshelf position={[10.7, 0, -5.8]} rotation={[0, Math.PI, 0]} hasTrophy={true} />

      <group position={[7.1, 0, -5.4]}>
        {/* Executive Mahogany Desk */}
        <mesh position={[0, 0.8, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.25, 0.14, 1.48]} />
          <meshStandardMaterial color="#78350f" roughness={0.45} />
        </mesh>
        <mesh position={[-1.3, 0.38, 0]} castShadow>
          <boxGeometry args={[0.5, 0.76, 1.3]} />
          <meshStandardMaterial color="#451a03" />
        </mesh>
        <mesh position={[1.3, 0.38, 0]} castShadow>
          <boxGeometry args={[0.5, 0.76, 1.3]} />
          <meshStandardMaterial color="#451a03" />
        </mesh>
        {/* Ultrawide Monitor */}
        <mesh position={[0, 1.18, -0.3]} castShadow>
          <boxGeometry args={[1.55, 0.58, 0.06]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
        <mesh position={[0, 1.18, -0.26]}>
          <planeGeometry args={[1.45, 0.48]} />
          <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={0.45} />
        </mesh>
        {/* Gold Nameplate */}
        <mesh position={[0, 0.93, 0.48]} castShadow>
          <boxGeometry args={[0.72, 0.14, 0.1]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.65} roughness={0.25} />
        </mesh>
        {/* Executive Chair */}
        <mesh position={[0, 0.5, -1.1]} castShadow>
          <boxGeometry args={[0.7, 0.14, 0.65]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0, 1.05, -1.38]} castShadow>
          <boxGeometry args={[0.68, 1.02, 0.14]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
      </group>

      {/* === PANTRY / COFFEE STATION === */}
      <group position={[7.7, 0, 6.95]}>
        {/* Kitchen Counter */}
        <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.5, 1.0, 1.55]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.45} />
        </mesh>
        <mesh position={[0, 1.03, 0]} castShadow>
          <boxGeometry args={[5.6, 0.08, 1.64]} />
          <meshStandardMaterial color="#1e293b" roughness={0.3} />
        </mesh>

        {/* Espresso Coffee Machine (rotated to face -Z toward player) */}
        <group position={[-0.6, 1.07, -0.1]} rotation={[0, Math.PI, 0]}>
          <mesh position={[0, 0.34, 0]} castShadow>
            <boxGeometry args={[0.76, 0.68, 0.64]} />
            <meshStandardMaterial color="#dc2626" roughness={0.28} metalness={0.25} />
          </mesh>
          <mesh position={[0, 0.46, 0.33]}>
            <boxGeometry args={[0.54, 0.24, 0.04]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.65} />
          </mesh>
          <mesh position={[0.18, 0.54, 0.36]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial
              color={isGettingCoffee ? '#fbbf24' : '#4ade80'}
              emissive={isGettingCoffee ? '#f59e0b' : '#22c55e'}
              emissiveIntensity={isGettingCoffee ? 2.4 : 1.6}
            />
          </mesh>
          {/* Coffee stream pouring when brewing */}
          {isGettingCoffee && (
            <mesh position={[0, 0.26, 0.24]}>
              <cylinderGeometry args={[0.015, 0.015, 0.26, 8]} />
              <meshStandardMaterial color="#451a03" emissive="#78350f" emissiveIntensity={0.5} />
            </mesh>
          )}
          <mesh position={[0, 0.12, 0.18]} castShadow>
            <cylinderGeometry args={[0.07, 0.06, 0.16, 10]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          <CoffeeSteam />
        </group>

        {/* Snack Jar & Pastries */}
        <mesh position={[-1.85, 1.24, 0.1]} castShadow>
          <cylinderGeometry args={[0.18, 0.18, 0.32, 12]} />
          <meshStandardMaterial color="#bae6fd" transparent opacity={0.65} />
        </mesh>
        <mesh position={[-1.85, 1.18, 0.1]}>
          <sphereGeometry args={[0.12, 8, 8]} />
          <meshStandardMaterial color="#d97706" />
        </mesh>

        {/* Mini Fridge */}
        <mesh position={[1.8, 0.88, 0]} castShadow>
          <boxGeometry args={[1.15, 1.76, 1.22]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.25} roughness={0.35} />
        </mesh>
        <mesh position={[1.38, 1.15, -0.62]}>
          <boxGeometry args={[0.06, 0.45, 0.05]} />
          <meshStandardMaterial color="#64748b" metalness={0.6} />
        </mesh>

        {/* Pantry Floating Label & Prompt */}
        <Html position={[-0.6, 2.35, 0]} center distanceFactor={11} zIndexRange={[10, 0]}>
          <div className="pointer-events-none flex flex-col items-center gap-1 whitespace-nowrap">
            <div className="px-2.5 py-0.5 rounded-full bg-teal-950/85 border border-teal-400/40 text-[11px] font-bold text-teal-200 shadow">
              {isGettingCoffee ? '☕ Menyeduh & Minum Espresso...' : '☕ Pantry & Mesin Kopi'}
            </div>
            {nearestInteractable === 'coffee' && !isGettingCoffee && (
              <div className="animate-bounce px-3 py-1 rounded-lg bg-amber-400 text-slate-950 font-extrabold text-xs shadow-xl border-2 border-white">
                [E] Minum Kopi (+45 Energi)
              </div>
            )}
          </div>
        </Html>
      </group>

      {/* Water Dispenser near Pantry East Wall */}
      <group position={[11.1, 0, 4.35]}>
        <mesh position={[0, 0.55, 0]} castShadow>
          <boxGeometry args={[0.58, 1.1, 0.58]} />
          <meshStandardMaterial color="#f8fafc" />
        </mesh>
        <mesh position={[0, 1.38, 0]} castShadow>
          <cylinderGeometry args={[0.22, 0.22, 0.56, 12]} />
          <meshStandardMaterial color="#38bdf8" transparent opacity={0.6} />
        </mesh>
      </group>

      {/* Pantry Round Cafe Table + 2 Stools */}
      <group position={[5.2, 0, 3.3]}>
        <mesh position={[0, 0.78, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.78, 0.78, 0.08, 16]} />
          <meshStandardMaterial color="#fef08a" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.38, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.1, 0.76, 10]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        {/* Stools */}
        {[-0.95, 0.95].map((sx, i) => (
          <group key={i} position={[sx, 0, 0]}>
            <mesh position={[0, 0.52, 0]} castShadow>
              <cylinderGeometry args={[0.24, 0.24, 0.07, 12]} />
              <meshStandardMaterial color="#0f766e" />
            </mesh>
            <mesh position={[0, 0.26, 0]}>
              <cylinderGeometry args={[0.05, 0.08, 0.5, 8]} />
              <meshStandardMaterial color="#334155" />
            </mesh>
          </group>
        ))}
      </group>

      {/* Decorative Potted Plants */}
      <LowPolyPlant position={[-10.6, 0, 8.4]} scale={1.18} />
      <LowPolyPlant position={[10.6, 0, -8.4]} scale={1.15} />
      <LowPolyPlant position={[1.1, 0, -8.6]} scale={0.98} />
      <LowPolyPlant position={[-10.6, 0, 1.5]} scale={0.98} />
      <LowPolyPlant position={[2.8, 0, 8.6]} scale={1.05} />

      {/* === NPCs === */}
      <Avatar3D
        position={[-5.2, 0, 3.0]}
        rotationY={0.45}
        shirtColor="#0ea5e9"
        pantsColor="#334155"
        hairColor="#1e293b"
        variant="mentor"
        label="Mas Budi"
        subLabel="Mentor"
        showPrompt={nearestInteractable === 'mentor'}
        promptText="[E] Bicara dengan Mas Budi"
        highlight={nearestInteractable === 'mentor'}
      />

      <Avatar3D
        position={[7.1, 0, -6.5]}
        rotationY={0.1}
        shirtColor="#1e293b"
        pantsColor="#0f172a"
        hairColor="#94a3b8"
        variant="boss"
        label="Pak Boss"
        subLabel="VP Engineering"
        showPrompt={nearestInteractable === 'boss'}
        promptText="[E] Bicara dengan Pak Boss"
        highlight={nearestInteractable === 'boss'}
      />

      {/* === PLAYER CHARACTER === */}
      <group ref={playerAvatarGroupRef}>
        <Avatar3D
          position={[0, 0, 0]}
          rotationY={0}
          shirtColor={shirtColor}
          pantsColor="#1e293b"
          hairColor="#1c1917"
          isMoving={!isSittingAtPc && !isGettingCoffee && isMoving}
          isSitting={isSittingAtPc}
          isTyping={isSittingAtPc}
          isDrinkingCoffee={isGettingCoffee}
          variant="player"
          label={playerName || 'Kamu'}
          subLabel={careerRank}
        />
      </group>
    </group>
  );
}
