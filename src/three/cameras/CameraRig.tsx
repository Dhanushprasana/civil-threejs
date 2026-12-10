import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { CameraPreset, CollisionBox, WalkthroughStart } from '../../types/project';

export interface MobileWalkInput {
  forward: number; // -1 to 1
  strafe: number; // -1 to 1
  turn: number; // -1 to 1
}

interface CameraRigProps {
  preset: CameraPreset;
  presetVersion: number;
  autoRotate?: boolean;
  walkthroughActive: boolean;
  walkthroughStart: WalkthroughStart;
  walkthroughVersion: number;
  walkableBounds: { minX: number; maxX: number; minZ: number; maxZ: number };
  colliders: CollisionBox[];
  moveSpeed?: number;
  mobileInputRef?: React.MutableRefObject<MobileWalkInput>;
}

const PLAYER_RADIUS = 0.35;

export const CameraRig: React.FC<CameraRigProps> = ({
  preset,
  presetVersion,
  autoRotate = false,
  walkthroughActive,
  walkthroughStart,
  walkthroughVersion,
  walkableBounds,
  colliders,
  moveSpeed = 3.4,
  mobileInputRef,
}) => {
  const { camera, gl } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);

  // Camera transition state for Orbit modes
  const transitionRef = useRef<{
    active: boolean;
    targetPos: THREE.Vector3;
    targetLook: THREE.Vector3;
  }>({
    active: false,
    targetPos: new THREE.Vector3(...preset.position),
    targetLook: new THREE.Vector3(...preset.target),
  });

  // Walkthrough state
  const keysRef = useRef<Record<string, boolean>>({});
  const yawPitchRef = useRef<{ yaw: number; pitch: number }>({ yaw: 0, pitch: 0 });
  const dragRef = useRef<{ dragging: boolean; lastX: number; lastY: number }>({
    dragging: false,
    lastX: 0,
    lastY: 0,
  });

  // Trigger smooth transition when preset or presetVersion changes (in non-walkthrough mode)
  useEffect(() => {
    if (walkthroughActive) return;
    transitionRef.current = {
      active: true,
      targetPos: new THREE.Vector3(...preset.position),
      targetLook: new THREE.Vector3(...preset.target),
    };
  }, [preset, presetVersion, walkthroughActive]);

  // Initialize walkthrough pose
  useEffect(() => {
    if (!walkthroughActive) return;
    const startPos = new THREE.Vector3(...walkthroughStart.position);
    const lookTarget = new THREE.Vector3(...walkthroughStart.lookAt);
    camera.position.copy(startPos);

    const dir = lookTarget.clone().sub(startPos).normalize();
    const yaw = Math.atan2(-dir.x, -dir.z);
    const pitch = Math.asin(THREE.MathUtils.clamp(dir.y, -0.8, 0.8));
    yawPitchRef.current = { yaw, pitch };

    const euler = new THREE.Euler(pitch, yaw, 0, 'YXZ');
    camera.quaternion.setFromEuler(euler);
  }, [walkthroughActive, walkthroughStart, walkthroughVersion, camera]);

  // Keyboard & pointer-drag listeners for walkthrough
  useEffect(() => {
    if (!walkthroughActive) return;

    const onKeyDown = (e: KeyboardEvent) => {
      keysRef.current[e.code] = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };

    const dom = gl.domElement;
    const onPointerDown = (e: PointerEvent) => {
      dragRef.current = { dragging: true, lastX: e.clientX, lastY: e.clientY };
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragRef.current.dragging) return;
      const dx = e.clientX - dragRef.current.lastX;
      const dy = e.clientY - dragRef.current.lastY;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;

      yawPitchRef.current.yaw -= dx * 0.0038;
      yawPitchRef.current.pitch = THREE.MathUtils.clamp(
        yawPitchRef.current.pitch - dy * 0.0032,
        -Math.PI / 3,
        Math.PI / 3
      );
    };
    const onPointerUp = () => {
      dragRef.current.dragging = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    return () => {
      keysRef.current = {};
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [walkthroughActive, gl]);

  const checkCollision = (x: number, z: number, y: number): boolean => {
    if (
      x < walkableBounds.minX + PLAYER_RADIUS ||
      x > walkableBounds.maxX - PLAYER_RADIUS ||
      z < walkableBounds.minZ + PLAYER_RADIUS ||
      z > walkableBounds.maxZ - PLAYER_RADIUS
    ) {
      return true;
    }

    // Only apply ground-floor wall colliders when on ground floor
    if (y > 3.5) return false;

    for (const box of colliders) {
      if (y < box.minY || y > box.maxY) continue;
      if (
        x + PLAYER_RADIUS > box.minX &&
        x - PLAYER_RADIUS < box.maxX &&
        z + PLAYER_RADIUS > box.minZ &&
        z - PLAYER_RADIUS < box.maxZ
      ) {
        return true;
      }
    }
    return false;
  };

  useFrame((_, delta) => {
    if (walkthroughActive) {
      const keys = keysRef.current;
      const mobile = mobileInputRef?.current;

      // Turn from mobile controls if active
      if (mobile && mobile.turn !== 0) {
        yawPitchRef.current.yaw -= mobile.turn * delta * 1.8;
      }

      const euler = new THREE.Euler(yawPitchRef.current.pitch, yawPitchRef.current.yaw, 0, 'YXZ');
      camera.quaternion.setFromEuler(euler);

      let fwd = 0;
      let right = 0;
      if (keys['KeyW'] || keys['ArrowUp']) fwd += 1;
      if (keys['KeyS'] || keys['ArrowDown']) fwd -= 1;
      if (keys['KeyD'] || keys['ArrowRight']) right += 1;
      if (keys['KeyA'] || keys['ArrowLeft']) right -= 1;

      if (mobile) {
        fwd += mobile.forward;
        right += mobile.strafe;
      }

      if (fwd !== 0 || right !== 0) {
        const forwardVec = new THREE.Vector3(0, 0, -1).applyAxisAngle(
          new THREE.Vector3(0, 1, 0),
          yawPitchRef.current.yaw
        );
        const rightVec = new THREE.Vector3(1, 0, 0).applyAxisAngle(
          new THREE.Vector3(0, 1, 0),
          yawPitchRef.current.yaw
        );

        const moveVec = new THREE.Vector3()
          .addScaledVector(forwardVec, fwd)
          .addScaledVector(rightVec, right);

        if (moveVec.lengthSq() > 0) {
          moveVec.normalize().multiplyScalar(moveSpeed * Math.min(delta, 0.05));
          const nextX = camera.position.x + moveVec.x;
          const nextZ = camera.position.z + moveVec.z;
          const curY = camera.position.y;

          // Slide along axes independently if one axis is clear
          if (!checkCollision(nextX, camera.position.z, curY)) {
            camera.position.x = nextX;
          }
          if (!checkCollision(camera.position.x, nextZ, curY)) {
            camera.position.z = nextZ;
          }
        }
      }
      return;
    }

    // Smooth preset transition in Orbit mode
    if (transitionRef.current.active && controlsRef.current) {
      const lerpFactor = Math.min(delta * 4.5, 1);
      camera.position.lerp(transitionRef.current.targetPos, lerpFactor);
      controlsRef.current.target.lerp(transitionRef.current.targetLook, lerpFactor);
      controlsRef.current.update();

      if (
        camera.position.distanceTo(transitionRef.current.targetPos) < 0.06 &&
        controlsRef.current.target.distanceTo(transitionRef.current.targetLook) < 0.06
      ) {
        transitionRef.current.active = false;
      }
    }
  });

  if (walkthroughActive) {
    return null;
  }

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.06}
      autoRotate={autoRotate}
      autoRotateSpeed={0.55}
      minDistance={5}
      maxDistance={32}
      maxPolarAngle={Math.PI / 2 - 0.04}
      onStart={() => {
        // Cancel preset animation if user grabs the camera
        transitionRef.current.active = false;
      }}
    />
  );
};
