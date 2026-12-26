import * as THREE from 'three';

/**
 * Generates an anatomically sculpted 3D Molar Tooth split cleanly at the
 * cemento-enamel junction (CEJ) into:
 * 1) `crown`: High-gloss ceramic enamel crown with 4 sculpted cusps, central fossa,
 *    developmental grooves, and natural buccal/lingual convexity.
 * 2) `root`: Bifurcated mesial/distal anatomical root trunk tapering smoothly.
 */
export function createAnatomicalToothGeometries(radialSegments = 88, heightSegments = 48): {
  crown: THREE.BufferGeometry;
  root: THREE.BufferGeometry;
} {
  const crown = buildCrownGeometry(radialSegments, heightSegments);
  const root = buildRootGeometry(radialSegments, Math.round(heightSegments * 0.85));
  return { crown, root };
}

function squircleRadius(theta: number, power = 3.2): number {
  const c = Math.abs(Math.cos(theta));
  const s = Math.abs(Math.sin(theta));
  return Math.pow(Math.pow(c, power) + Math.pow(s, power), -1 / power);
}

function buildCrownGeometry(radialSegments: number, heightSegments: number): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const crownHeight = 1.08;
  const cejY = -0.18;

  for (let iy = 0; iy <= heightSegments; iy++) {
    const v = iy / heightSegments; // 0 = occlusal apex/center, 1 = CEJ margin
    // Smooth spherical-to-cylindrical profile along v
    const profileAngle = v * (Math.PI * 0.56);
    let baseRadius = Math.sin(profileAngle);

    // Slight occlusal table flattening and mid-crown anatomical bulge
    const bulge = 1 + 0.14 * Math.sin(v * Math.PI) - 0.12 * Math.pow(v, 2.2);
    baseRadius *= 0.86 * bulge;

    // CEJ subtle scalloped collar at v -> 1
    const yBase = cejY + crownHeight * Math.cos(profileAngle * 0.92);

    for (let ix = 0; ix <= radialSegments; ix++) {
      const u = ix / radialSegments;
      const theta = u * Math.PI * 2;

      const sq = squircleRadius(theta, 3.0);
      // Slightly wider mesio-distally than bucco-lingually for realistic molar proportions
      const aspectX = 1.06;
      const aspectZ = 0.94;

      // 4 anatomical cusps positioned around diagonal quadrants
      const cuspWave =
        0.5 +
        0.5 * Math.cos(4 * theta - 0.15) * 0.72 +
        0.18 * Math.cos(2 * theta + 0.4);

      // Occlusal fossa (dip in center, elevated cusps around r ~ 0.45..0.85)
      const occlusalMask = Math.exp(-Math.pow((v - 0.22) / 0.19, 2));
      const centerFossa = Math.exp(-Math.pow(v / 0.13, 2)) * 0.18;
      const groovePinch = Math.pow(Math.abs(Math.sin(2 * theta)), 8) * Math.exp(-Math.pow(v / 0.34, 2)) * 0.075;

      // Scalloped CEJ margin wave
      const cejScallop = Math.pow(v, 3) * 0.055 * Math.cos(2 * theta);

      const y = yBase + occlusalMask * cuspWave * 0.16 - centerFossa - groovePinch + cejScallop;
      const r = Math.max(0.0005, baseRadius * sq * (1 - 0.04 * Math.pow(v, 3)));

      const x = r * Math.cos(theta) * aspectX;
      const z = r * Math.sin(theta) * aspectZ;

      positions.push(x, y, z);
      uvs.push(u, 1 - v);
    }
  }

  const row = radialSegments + 1;
  for (let iy = 0; iy < heightSegments; iy++) {
    for (let ix = 0; ix < radialSegments; ix++) {
      const a = iy * row + ix;
      const b = a + 1;
      const c = (iy + 1) * row + ix;
      const d = c + 1;
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

function buildRootGeometry(radialSegments: number, heightSegments: number): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  // Match CEJ collar of crown smoothly, then bifurcate into twin sculpted roots
  const cejY = -0.18;
  const rootLength = 1.24;
  const crownEndProfileAngle = Math.PI * 0.56;
  const crownEndRadius = Math.sin(crownEndProfileAngle) * 0.86 * (1 + 0.14 * Math.sin(Math.PI) - 0.12);

  for (let iy = 0; iy <= heightSegments; iy++) {
    const v = iy / heightSegments; // 0 = CEJ collar, 1 = root apex

    const cejBlend = Math.exp(-v * 6);
    const trunkTaper = Math.pow(1 - v * 0.88, 0.72);
    const yBase = cejY - v * rootLength;

    // Bifurcation strength increases smoothly below root trunk (v > 0.22)
    const splitAmount = Math.max(0, (v - 0.18) / 0.82);
    const splitCurve = Math.pow(splitAmount, 1.25);

    for (let ix = 0; ix <= radialSegments; ix++) {
      const u = ix / radialSegments;
      const theta = u * Math.PI * 2;

      const sq = squircleRadius(theta, 3.0);
      const cejScallop = cejBlend * 0.055 * Math.cos(2 * theta);

      // Pinch along Z axis to form dual mesial/distal roots
      const pinchFactor = 1 - 0.78 * splitCurve * Math.pow(Math.sin(theta), 2);
      // Slight lateral flare of the two roots + inward apical curve
      const rootOffsetX =
        Math.sign(Math.cos(theta)) *
        0.24 *
        Math.sin(splitAmount * Math.PI * 0.82) *
        Math.pow(Math.abs(Math.cos(theta)), 0.8);

      // Gentle physiological distal curvature near apex
      const apicalCurveX = 0.08 * Math.pow(v, 2.2);

      const radius = crownEndRadius * 0.94 * sq * trunkTaper * Math.max(0.16, pinchFactor);
      const x = radius * Math.cos(theta) * 1.04 + rootOffsetX + apicalCurveX;
      const z = radius * Math.sin(theta) * 0.9 * (1 - 0.35 * splitCurve);
      const y = yBase + cejScallop;

      positions.push(x, y, z);
      uvs.push(u, 1 - v);
    }
  }

  const row = radialSegments + 1;
  for (let iy = 0; iy < heightSegments; iy++) {
    for (let ix = 0; ix < radialSegments; ix++) {
      const a = iy * row + ix;
      const b = a + 1;
      const c = (iy + 1) * row + ix;
      const d = c + 1;
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/**
 * Generates an anterior aesthetic incisor / veneer-sculpted crown geometry
 * for the Smile Arch transformation & 3D Smile Inspection.
 */
export function createAnteriorToothGeometry(width = 0.42, height = 0.62, depth = 0.24): THREE.BufferGeometry {
  const geom = new THREE.SphereGeometry(1, 36, 36);
  const pos = geom.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);

    // Taper toward cervical gumline (top y > 0) and flatten gracefully toward incisal edge (y < 0)
    const yNorm = (v.y + 1) * 0.5; // 0 = bottom incisal edge, 1 = top cervical neck
    const cervicalTaper = 1 - 0.26 * Math.pow(yNorm, 1.8);
    const incisalEdgeFlatten = 1 - 0.68 * Math.pow(1 - yNorm, 2.4);

    // Subtle labial convexity (front z > 0) & lingual concavity (back z < 0)
    const labialCurve = v.z > 0 ? 1.0 : 0.72;
    const cornerSoft = Math.pow(Math.abs(v.x), 2.5);

    v.x = v.x * width * 0.5 * cervicalTaper;
    v.y = v.y * height * 0.5 + cornerSoft * 0.03;
    v.z = v.z * depth * 0.5 * incisalEdgeFlatten * labialCurve + (1 - v.x * v.x) * 0.02;

    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geom.computeVertexNormals();
  return geom;
}
