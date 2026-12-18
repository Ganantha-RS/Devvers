import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

export default function Avatar3D({
  position = [0, 0, 0],
  rotationY = 0,
  shirtColor = '#4f46e5',
  pantsColor = '#1e293b',
  skinColor = '#f6c39b',
  hairColor = '#1e1b18',
  isMoving = false,
  isSitting = false,
  isTyping = false,
  isDrinkingCoffee = false,
  variant = 'player', // 'player' | 'mentor' | 'boss'
  label = '',
  subLabel = '',
  showPrompt = false,
  promptText = '[E] Interaksi',
  highlight = false,
}) {
  const groupRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const headRef = useRef();
  const walkTime = useRef(0);
  const coffeeTimer = useRef(0);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const lerpFactor = Math.min(1, dt * 14);

    if (isDrinkingCoffee) {
      coffeeTimer.current += dt;
      const t = coffeeTimer.current;
      // Phase 1 (0..0.9s): reach cup from machine; Phase 2 (0.9s+): lift and sip!
      const isSipping = t > 0.85;
      const sipBob = isSipping ? Math.sin((t - 0.85) * 6.5) * 0.14 : 0;

      if (groupRef.current) {
        groupRef.current.position.y = THREE.MathUtils.lerp(
          groupRef.current.position.y,
          Math.sin(t * 3) * 0.02,
          lerpFactor
        );
      }
      if (leftLegRef.current) {
        leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0, lerpFactor);
      }
      if (rightLegRef.current) {
        rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0, lerpFactor);
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.15, lerpFactor);
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.08, lerpFactor);
      }
      if (rightArmRef.current) {
        const targetRx = isSipping ? -2.02 + sipBob : -1.05;
        const targetRz = isSipping ? -0.36 : -0.12;
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, targetRx, lerpFactor);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, targetRz, lerpFactor);
      }
      if (headRef.current) {
        const targetHeadX = isSipping ? -0.18 + sipBob * 0.5 : 0.08;
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetHeadX, lerpFactor);
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0, lerpFactor);
      }
      return;
    } else {
      coffeeTimer.current = 0;
    }

    if (isSitting) {
      walkTime.current += dt * (isTyping ? 18 : 2.5);

      // Lower body onto chair cushion
      if (groupRef.current) {
        groupRef.current.position.y = THREE.MathUtils.lerp(
          groupRef.current.position.y,
          -0.27,
          lerpFactor
        );
      }

      // Bend legs forward cleanly under the desk
      if (leftLegRef.current) {
        leftLegRef.current.rotation.x = THREE.MathUtils.lerp(
          leftLegRef.current.rotation.x,
          -1.45,
          lerpFactor
        );
      }
      if (rightLegRef.current) {
        rightLegRef.current.rotation.x = THREE.MathUtils.lerp(
          rightLegRef.current.rotation.x,
          -1.45,
          lerpFactor
        );
      }

      // Typing animation on keyboard
      if (isTyping) {
        const leftTap = Math.sin(walkTime.current) * 0.14;
        const rightTap = Math.cos(walkTime.current * 1.1) * 0.14;
        if (leftArmRef.current) {
          leftArmRef.current.rotation.x = THREE.MathUtils.lerp(
            leftArmRef.current.rotation.x,
            -1.15 + leftTap,
            lerpFactor
          );
          leftArmRef.current.rotation.z = THREE.MathUtils.lerp(
            leftArmRef.current.rotation.z,
            -0.14,
            lerpFactor
          );
        }
        if (rightArmRef.current) {
          rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
            rightArmRef.current.rotation.x,
            -1.15 + rightTap,
            lerpFactor
          );
          rightArmRef.current.rotation.z = THREE.MathUtils.lerp(
            rightArmRef.current.rotation.z,
            0.14,
            lerpFactor
          );
        }
        if (headRef.current) {
          headRef.current.rotation.y = Math.sin(walkTime.current * 0.08) * 0.18;
          headRef.current.rotation.x = THREE.MathUtils.lerp(
            headRef.current.rotation.x,
            0.14,
            lerpFactor
          );
        }
      } else {
        if (leftArmRef.current) {
          leftArmRef.current.rotation.x = THREE.MathUtils.lerp(
            leftArmRef.current.rotation.x,
            -0.95,
            lerpFactor
          );
        }
        if (rightArmRef.current) {
          rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
            rightArmRef.current.rotation.x,
            -0.95,
            lerpFactor
          );
        }
      }
      return;
    }

    // Standing / Walking animations
    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = THREE.MathUtils.lerp(
        leftArmRef.current.rotation.z,
        0,
        lerpFactor
      );
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(
        rightArmRef.current.rotation.z,
        0,
        lerpFactor
      );
    }
    if (headRef.current) {
      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        0,
        lerpFactor
      );
    }

    if (isMoving) {
      walkTime.current += dt * 10;
      const swing = Math.sin(walkTime.current) * 0.65;
      if (leftArmRef.current) leftArmRef.current.rotation.x = swing;
      if (rightArmRef.current) rightArmRef.current.rotation.x = -swing;
      if (leftLegRef.current) leftLegRef.current.rotation.x = -swing * 0.9;
      if (rightLegRef.current) rightLegRef.current.rotation.x = swing * 0.9;
      if (groupRef.current) {
        groupRef.current.position.y = Math.abs(Math.sin(walkTime.current)) * 0.07;
      }
      if (headRef.current) {
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0, lerpFactor);
      }
    } else {
      walkTime.current += dt * 2.2;
      const idleBob = Math.sin(walkTime.current) * 0.02;
      if (leftArmRef.current) leftArmRef.current.rotation.x *= 0.85;
      if (rightArmRef.current) rightArmRef.current.rotation.x *= 0.85;
      if (leftLegRef.current) leftLegRef.current.rotation.x *= 0.85;
      if (rightLegRef.current) rightLegRef.current.rotation.x *= 0.85;
      if (groupRef.current) {
        groupRef.current.position.y = THREE.MathUtils.lerp(
          groupRef.current.position.y,
          idleBob,
          lerpFactor
        );
      }
      if (headRef.current) {
        if (variant !== 'player') {
          headRef.current.rotation.y = Math.sin(walkTime.current * 0.5) * 0.14;
        } else {
          headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0, lerpFactor);
        }
      }
    }
  });

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Highlight ring on floor when near NPC */}
      {highlight && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[0.62, 0.78, 24]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.85} />
        </mesh>
      )}

      <group ref={groupRef}>
        {/* Legs */}
        <group position={[-0.16, 0.72, 0]} ref={leftLegRef}>
          <mesh position={[0, -0.34, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.24, 0.68, 0.26]} />
            <meshStandardMaterial color={pantsColor} roughness={0.75} />
          </mesh>
          <mesh position={[0, -0.66, 0.04]} castShadow>
            <boxGeometry args={[0.26, 0.12, 0.34]} />
            <meshStandardMaterial color="#0f172a" roughness={0.6} />
          </mesh>
        </group>

        <group position={[0.16, 0.72, 0]} ref={rightLegRef}>
          <mesh position={[0, -0.34, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.24, 0.68, 0.26]} />
            <meshStandardMaterial color={pantsColor} roughness={0.75} />
          </mesh>
          <mesh position={[0, -0.66, 0.04]} castShadow>
            <boxGeometry args={[0.26, 0.12, 0.34]} />
            <meshStandardMaterial color="#0f172a" roughness={0.6} />
          </mesh>
        </group>

        {/* Torso */}
        <mesh position={[0, 1.08, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.62, 0.72, 0.34]} />
          <meshStandardMaterial color={shirtColor} roughness={0.65} />
        </mesh>

        {/* Boss Tie / Player Lanyard */}
        {variant === 'boss' && (
          <group position={[0, 1.12, 0.18]}>
            <mesh>
              <boxGeometry args={[0.14, 0.42, 0.03]} />
              <meshStandardMaterial color="#ffffff" />
            </mesh>
            <mesh position={[0, -0.02, 0.015]}>
              <boxGeometry args={[0.08, 0.36, 0.03]} />
              <meshStandardMaterial color="#dc2626" />
            </mesh>
          </group>
        )}

        {variant === 'player' && (
          <mesh position={[0.16, 1.14, 0.18]}>
            <boxGeometry args={[0.12, 0.16, 0.02]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
        )}

        {/* Arms */}
        <group position={[-0.43, 1.38, 0]} ref={leftArmRef}>
          <mesh position={[0, -0.28, 0]} castShadow>
            <boxGeometry args={[0.2, 0.62, 0.22]} />
            <meshStandardMaterial color={shirtColor} roughness={0.65} />
          </mesh>
          <mesh position={[0, -0.58, 0]} castShadow>
            <boxGeometry args={[0.18, 0.14, 0.18]} />
            <meshStandardMaterial color={skinColor} roughness={0.7} />
          </mesh>
        </group>

        <group position={[0.43, 1.38, 0]} ref={rightArmRef}>
          <mesh position={[0, -0.28, 0]} castShadow>
            <boxGeometry args={[0.2, 0.62, 0.22]} />
            <meshStandardMaterial color={shirtColor} roughness={0.65} />
          </mesh>
          <mesh position={[0, -0.58, 0]} castShadow>
            <boxGeometry args={[0.18, 0.14, 0.18]} />
            <meshStandardMaterial color={skinColor} roughness={0.7} />
          </mesh>
          {/* Coffee Cup held while drinking */}
          {isDrinkingCoffee && (
            <group position={[0, -0.62, 0.1]} rotation={[Math.PI / 2.2, 0, 0]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.085, 0.07, 0.18, 12]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.3} />
              </mesh>
              <mesh position={[0, 0.075, 0]}>
                <cylinderGeometry args={[0.075, 0.075, 0.02, 12]} />
                <meshStandardMaterial color="#451a03" roughness={0.2} />
              </mesh>
            </group>
          )}
        </group>

        {/* Head */}
        <group position={[0, 1.72, 0]} ref={headRef}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.5, 0.5, 0.48]} />
            <meshStandardMaterial color={skinColor} roughness={0.7} />
          </mesh>

          {/* Hair */}
          <mesh position={[0, 0.24, -0.02]} castShadow>
            <boxGeometry args={[0.54, 0.16, 0.52]} />
            <meshStandardMaterial color={hairColor} roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.08, -0.23]} castShadow>
            <boxGeometry args={[0.52, 0.32, 0.08]} />
            <meshStandardMaterial color={hairColor} roughness={0.8} />
          </mesh>

          {/* Eyes */}
          <mesh position={[-0.11, 0.03, 0.245]}>
            <boxGeometry args={[0.07, 0.08, 0.02]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
          <mesh position={[0.11, 0.03, 0.245]}>
            <boxGeometry args={[0.07, 0.08, 0.02]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>

          {/* Smile */}
          <mesh position={[0, -0.1, 0.245]}>
            <boxGeometry args={[0.14, 0.035, 0.02]} />
            <meshStandardMaterial color="#7c2d12" />
          </mesh>

          {/* Mentor Glasses */}
          {variant === 'mentor' && (
            <group position={[0, 0.03, 0.255]}>
              <mesh position={[-0.11, 0, 0]}>
                <boxGeometry args={[0.14, 0.11, 0.02]} />
                <meshStandardMaterial color="#1e293b" wireframe />
              </mesh>
              <mesh position={[0.11, 0, 0]}>
                <boxGeometry args={[0.14, 0.11, 0.02]} />
                <meshStandardMaterial color="#1e293b" wireframe />
              </mesh>
              <mesh position={[0, 0.02, 0]}>
                <boxGeometry args={[0.08, 0.02, 0.02]} />
                <meshStandardMaterial color="#1e293b" />
              </mesh>
            </group>
          )}

          {/* Boss Mustache */}
          {variant === 'boss' && (
            <mesh position={[0, -0.055, 0.252]}>
              <boxGeometry args={[0.2, 0.045, 0.03]} />
              <meshStandardMaterial color={hairColor} />
            </mesh>
          )}
        </group>
      </group>

      {/* Floating NPC Nameplate / Prompt */}
      {(label || showPrompt) && !isSitting && !isDrinkingCoffee && (
        <Html position={[0, 2.55, 0]} center distanceFactor={11} zIndexRange={[10, 0]}>
          <div className="pointer-events-none flex flex-col items-center gap-1 whitespace-nowrap">
            {label && (
              <div className="px-2.5 py-0.5 rounded-full bg-slate-900/85 border border-white/15 backdrop-blur-sm shadow-lg text-center">
                <span className="text-[11px] font-bold text-white tracking-wide">{label}</span>
                {subLabel && (
                  <span className="ml-1.5 text-[10px] font-medium text-sky-300">{subLabel}</span>
                )}
              </div>
            )}
            {showPrompt && (
              <div className="animate-bounce px-3 py-1 rounded-lg bg-amber-400 text-slate-950 font-extrabold text-xs shadow-xl border-2 border-white">
                {promptText}
              </div>
            )}
          </div>
        </Html>
      )}
    </group>
  );
}
