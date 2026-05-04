'use client';

import gsap from 'gsap';
import * as THREE from 'three';

interface IntroRefs {
  lid: THREE.Group;
  camera: THREE.PerspectiveCamera;
  onReveal: () => void;
}

/**
 * Coordinates cinematic intro:
 * 1) Laptop lid opens.
 * 2) Camera glides toward screen.
 * 3) UI cross-fades into landing sections.
 */
export const buildIntroTimeline = ({ lid, camera, onReveal }: IntroRefs) => {
  const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });

  tl.to(lid.rotation, { x: -1.32, duration: 2.2 }, 0)
    .to(camera.position, { z: 2.2, y: 0.8, duration: 2.4 }, 0.2)
    .to(camera.position, { z: 1.35, y: 0.42, duration: 2.6 }, 1.3)
    .to({}, { duration: 0.2, onComplete: onReveal });

  return tl;
};
