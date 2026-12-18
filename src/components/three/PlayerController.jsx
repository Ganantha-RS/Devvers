import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { OFFICE_BOUNDS, OFFICE_COLLIDERS, INTERACTABLES } from '../../data/gameData';

const PLAYER_RADIUS = 0.48;
const MOVE_SPEED = 5.6;

function resolveCollisions(x, z) {
  let nx = Math.max(OFFICE_BOUNDS.minX + PLAYER_RADIUS, Math.min(OFFICE_BOUNDS.maxX - PLAYER_RADIUS, x));
  let nz = Math.max(OFFICE_BOUNDS.minZ + PLAYER_RADIUS, Math.min(OFFICE_BOUNDS.maxZ - PLAYER_RADIUS, z));

  for (const box of OFFICE_COLLIDERS) {
    const closestX = Math.max(box.minX, Math.min(nx, box.maxX));
    const closestZ = Math.max(box.minZ, Math.min(nz, box.maxZ));
    const dx = nx - closestX;
    const dz = nz - closestZ;
    const distSq = dx * dx + dz * dz;

    if (distSq < PLAYER_RADIUS * PLAYER_RADIUS) {
      const dist = Math.sqrt(distSq);
      if (dist > 0.0001) {
        const push = PLAYER_RADIUS - dist;
        nx += (dx / dist) * push;
        nz += (dz / dist) * push;
      } else {
        // Inside box center fallback: push out along nearest edge
        const dLeft = Math.abs(nx - box.minX);
        const dRight = Math.abs(box.maxX - nx);
        const dTop = Math.abs(nz - box.minZ);
        const dBot = Math.abs(box.maxZ - nz);
        const minD = Math.min(dLeft, dRight, dTop, dBot);
        if (minD === dLeft) nx = box.minX - PLAYER_RADIUS;
        else if (minD === dRight) nx = box.maxX + PLAYER_RADIUS;
        else if (minD === dTop) nz = box.minZ - PLAYER_RADIUS;
        else nz = box.maxZ + PLAYER_RADIUS;
      }
    }
  }
  return { x: nx, z: nz };
}

export default function PlayerController({
  phase,
  controlsDisabled,
  isSittingAtPc,
  isGettingCoffee,
  playerPosRef,
  playerRotRef,
  setIsMoving,
  onNearestChange,
  onInteract,
  joystickRef,
  cameraYawRef,
}) {
  const { camera, gl } = useThree();
  const keysRef = useRef({});
  const yawRef = useRef(0.3);
  const pitchRef = useRef(0.36);
  const distRef = useRef(6.2);
  const draggingRef = useRef(false);
  const activeCamPointerIdRef = useRef(null);
  const lastMouseRef = useRef({ x: 0, y: 0 });
  const nearestRef = useRef(null);
  const movingStateRef = useRef(false);
  const orbitAngleRef = useRef(0);

  const camTarget = useRef(new THREE.Vector3());
  const desiredCamPos = useRef(new THREE.Vector3());

  const phaseRef = useRef(phase);
  const controlsDisabledRef = useRef(controlsDisabled);
  const onInteractRef = useRef(onInteract);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    controlsDisabledRef.current = controlsDisabled;
    if (controlsDisabled) {
      keysRef.current = {};
      draggingRef.current = false;
      activeCamPointerIdRef.current = null;
      if (joystickRef?.current) {
        joystickRef.current = { x: 0, y: 0 };
      }
    }
  }, [controlsDisabled, joystickRef]);

  useEffect(() => {
    onInteractRef.current = onInteract;
  }, [onInteract]);

  // Sync keyboard & mouse orbit controls (mounted once per canvas so keyup is never missed)
  useEffect(() => {
    const clearInputs = () => {
      keysRef.current = {};
      draggingRef.current = false;
      activeCamPointerIdRef.current = null;
      if (joystickRef?.current) {
        joystickRef.current = { x: 0, y: 0 };
      }
    };

    const handleKeyDown = (e) => {
      if (controlsDisabledRef.current || phaseRef.current !== 'playing') return;
      const code = e.code;
      keysRef.current[code] = true;

      if (code === 'KeyE' && !e.repeat) {
        if (nearestRef.current) {
          onInteractRef.current(nearestRef.current);
        }
      }
    };

    const handleKeyUp = (e) => {
      keysRef.current[e.code] = false;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) clearInputs();
    };

    const dom = gl.domElement;

    const handlePointerDown = (e) => {
      if (phaseRef.current !== 'playing' || controlsDisabledRef.current) return;
      if (activeCamPointerIdRef.current !== null) return;
      activeCamPointerIdRef.current = e.pointerId;
      draggingRef.current = true;
      lastMouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e) => {
      if (
        !draggingRef.current ||
        e.pointerId !== activeCamPointerIdRef.current ||
        phaseRef.current !== 'playing' ||
        controlsDisabledRef.current
      ) {
        return;
      }
      const dx = e.clientX - lastMouseRef.current.x;
      const dy = e.clientY - lastMouseRef.current.y;
      lastMouseRef.current = { x: e.clientX, y: e.clientY };

      yawRef.current -= dx * 0.0065;
      pitchRef.current = Math.max(0.14, Math.min(0.58, pitchRef.current + dy * 0.005));
    };

    const handlePointerUp = (e) => {
      if (e.pointerId === activeCamPointerIdRef.current || e.type === 'blur') {
        draggingRef.current = false;
        activeCamPointerIdRef.current = null;
      }
    };

    const handleWheel = (e) => {
      if (phaseRef.current !== 'playing' || controlsDisabledRef.current) return;
      distRef.current = Math.max(3.6, Math.min(7.6, distRef.current + e.deltaY * 0.005));
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', clearInputs);
    window.addEventListener('contextmenu', clearInputs);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    dom.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    dom.addEventListener('wheel', handleWheel, { passive: true });

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', clearInputs);
      window.removeEventListener('contextmenu', clearInputs);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      dom.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      dom.removeEventListener('wheel', handleWheel);
    };
  }, [gl, joystickRef]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    // Start Screen / Ending Screen: Cinematic overhead orbiting camera
    if (phase === 'start' || phase === 'ending') {
      orbitAngleRef.current += dt * 0.16;
      const radius = 15.0;
      camera.position.set(
        Math.sin(orbitAngleRef.current) * radius,
        12.2,
        Math.cos(orbitAngleRef.current) * radius
      );
      camera.lookAt(0, 0.8, 0);
      return;
    }

    // Seated at PC camera: showcase character sitting & typing at monitors on left side of screen
    if (isSittingAtPc) {
      if (movingStateRef.current) {
        movingStateRef.current = false;
        setIsMoving(false);
      }
      desiredCamPos.current.set(-2.9, 2.05, -1.7);
      camTarget.current.set(-4.65, 1.12, -3.85);
      camera.position.lerp(desiredCamPos.current, 1 - Math.exp(-8 * dt));
      camera.lookAt(camTarget.current);
      return;
    }

    // Pantry coffee break close-up camera
    if (isGettingCoffee) {
      if (movingStateRef.current) {
        movingStateRef.current = false;
        setIsMoving(false);
      }
      desiredCamPos.current.set(5.45, 2.0, 4.1);
      camTarget.current.set(7.1, 1.35, 6.05);
      camera.position.lerp(desiredCamPos.current, 1 - Math.exp(-8 * dt));
      camera.lookAt(camTarget.current);
      return;
    }

    // Clear keys if modal/dialog is open
    if (controlsDisabled) {
      keysRef.current = {};
      if (movingStateRef.current) {
        movingStateRef.current = false;
        setIsMoving(false);
      }
    } else {
      // Calculate movement vector from keyboard + virtual joystick
      let moveForward = 0;
      let moveRight = 0;
      const k = keysRef.current;

      if (k['KeyW'] || k['ArrowUp']) moveForward += 1;
      if (k['KeyS'] || k['ArrowDown']) moveForward -= 1;
      if (k['KeyD'] || k['ArrowRight']) moveRight += 1;
      if (k['KeyA'] || k['ArrowLeft']) moveRight -= 1;

      if (joystickRef?.current) {
        moveRight += joystickRef.current.x;
        moveForward -= joystickRef.current.y;
      }

      const len = Math.hypot(moveForward, moveRight);
      const isCurrentlyMoving = len > 0.08;

      if (isCurrentlyMoving !== movingStateRef.current) {
        movingStateRef.current = isCurrentlyMoving;
        setIsMoving(isCurrentlyMoving);
      }

      if (isCurrentlyMoving) {
        const normF = moveForward / Math.max(1, len);
        const normR = moveRight / Math.max(1, len);

        // Camera-relative world movement (Roblox style)
        const yaw = yawRef.current;
        const forwardX = -Math.sin(yaw);
        const forwardZ = -Math.cos(yaw);
        const rightX = Math.cos(yaw);
        const rightZ = -Math.sin(yaw);

        const dirX = forwardX * normF + rightX * normR;
        const dirZ = forwardZ * normF + rightZ * normR;

        const targetX = playerPosRef.current.x + dirX * MOVE_SPEED * dt;
        const targetZ = playerPosRef.current.z + dirZ * MOVE_SPEED * dt;

        const resolved = resolveCollisions(targetX, targetZ);
        playerPosRef.current.x = resolved.x;
        playerPosRef.current.z = resolved.z;

        // Smoothly rotate character toward movement direction
        const targetAngle = Math.atan2(dirX, dirZ);
        let diff = targetAngle - playerRotRef.current;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        playerRotRef.current += diff * Math.min(1, dt * 12);
      }
    }

    if (cameraYawRef) {
      cameraYawRef.current = yawRef.current;
    }

    // Check closest interactable
    let closestId = null;
    let closestDist = Infinity;
    for (const item of INTERACTABLES) {
      const dx = playerPosRef.current.x - item.position[0];
      const dz = playerPosRef.current.z - item.position[2];
      const d = Math.hypot(dx, dz);
      if (d <= item.radius && d < closestDist) {
        closestDist = d;
        closestId = item.id;
      }
    }
    if (closestId !== nearestRef.current) {
      nearestRef.current = closestId;
      onNearestChange(closestId);
    }

    // Third-person smooth follow camera
    const px = playerPosRef.current.x;
    const pz = playerPosRef.current.z;
    const d = distRef.current;
    const pitch = pitchRef.current;
    const yaw = yawRef.current;

    const horizDist = d * Math.cos(pitch);
    const vertDist = d * Math.sin(pitch) + 1.4;

    const rawCamX = px + Math.sin(yaw) * horizDist;
    const rawCamZ = pz + Math.cos(yaw) * horizDist;

    desiredCamPos.current.set(
      Math.max(OFFICE_BOUNDS.minX, Math.min(OFFICE_BOUNDS.maxX, rawCamX)),
      Math.max(1.1, Math.min(4.75, vertDist)),
      Math.max(OFFICE_BOUNDS.minZ, Math.min(OFFICE_BOUNDS.maxZ, rawCamZ))
    );

    camTarget.current.set(px, 1.35, pz);
    camera.position.lerp(desiredCamPos.current, 1 - Math.exp(-12 * dt));
    camera.lookAt(camTarget.current);
  });

  return null;
}
