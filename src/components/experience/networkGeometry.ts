import * as THREE from "three";
import { ClusterId } from "@/types/portfolio";

export interface ArchitecturalNode {
  id: number;
  position: THREE.Vector3;
  basePosition: THREE.Vector3;
  scale: number;
  clusterId: ClusterId | "core";
  tier: "hub" | "relay" | "lattice";
  phase: number;
}

export interface ClusterAnchor {
  id: ClusterId;
  label: string;
  code: string;
  center: THREE.Vector3;
  color: THREE.Color;
}

export const CLUSTER_ANCHORS: ClusterAnchor[] = [
  {
    id: "cluster-lighthouse",
    label: "LIGHTHOUSE // RAG.SYS",
    code: "01",
    center: new THREE.Vector3(-3.2, 1.65, 0.9),
    color: new THREE.Color("#A6D8CD"),
  },
  {
    id: "cluster-nova",
    label: "NOVA // CBT.ENGINE",
    code: "02",
    center: new THREE.Vector3(3.3, 1.45, 0.5),
    color: new THREE.Color("#A6C5E4"),
  },
  {
    id: "cluster-maganta",
    label: "MAGANTA // STAGE.3D",
    code: "03",
    center: new THREE.Color("#F2F0EA") ? new THREE.Vector3(-2.8, -1.55, 1.25) : new THREE.Vector3(-2.8, -1.55, 1.25),
    color: new THREE.Color("#F2F0EA"),
  },
  {
    id: "cluster-cab-store",
    label: "CAB // BOOKSTORE",
    code: "04",
    center: new THREE.Vector3(2.9, -1.45, 1.0),
    color: new THREE.Color("#A6D8CD"),
  },
  {
    id: "cluster-cab-eraport",
    label: "CAB // E-RAPORT",
    code: "05",
    center: new THREE.Vector3(-0.3, 2.65, -0.9),
    color: new THREE.Color("#A6C5E4"),
  },
  {
    id: "cluster-cab-ops",
    label: "CAB // PAYROLL & WEB",
    code: "06",
    center: new THREE.Vector3(0.4, -2.55, -0.7),
    color: new THREE.Color("#AEB8C1"),
  },
  {
    id: "cluster-dcika",
    label: "D'CIKA // PATISSERIE",
    code: "08",
    center: new THREE.Vector3(0.1, 0.25, 2.35),
    color: new THREE.Color("#E8551A"),
  },
  {
    id: "cluster-dmcatering",
    label: "DM CATERING // WEDDING",
    code: "09",
    center: new THREE.Vector3(1.65, -0.45, 2.1),
    color: new THREE.Color("#C9965B"),
  },
];

// Deterministic PRNG (Mulberry32) so the architectural network is 100% consistent across renders
function createSeededRandom(seed: number) {
  let a = seed;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface NetworkData {
  nodes: ArchitecturalNode[];
  primaryLinePositions: Float32Array;
  secondaryLinePositions: Float32Array;
  clusterLineMap: Record<ClusterId, Float32Array>;
  pulseSegments: { start: THREE.Vector3; end: THREE.Vector3; speed: number; offset: number }[];
}

export function buildArchitecturalNetwork(isMobile = false): NetworkData {
  const rand = createSeededRandom(20261026);
  const nodes: ArchitecturalNode[] = [];
  let nodeId = 0;

  // 1. Central Architectural Spine (Suspended Tensegrity Core)
  const coreCount = isMobile ? 18 : 32;
  for (let i = 0; i < coreCount; i++) {
    const t = i / (coreCount - 1);
    const angle = t * Math.PI * 4;
    const radius = 0.55 + Math.sin(t * Math.PI) * 0.65;
    const x = Math.cos(angle) * radius + (rand() - 0.5) * 0.25;
    const y = (t - 0.5) * 3.8;
    const z = Math.sin(angle) * radius + (rand() - 0.5) * 0.25;

    const pos = new THREE.Vector3(x, y, z);
    nodes.push({
      id: nodeId++,
      position: pos.clone(),
      basePosition: pos.clone(),
      scale: i % 4 === 0 ? 1.5 : 0.85,
      clusterId: "core",
      tier: i % 4 === 0 ? "hub" : "relay",
      phase: rand() * Math.PI * 2,
    });
  }

  // 2. Six Distinct Architectural Knowledge Clusters
  const nodesPerCluster = isMobile ? 16 : 28;
  for (const anchor of CLUSTER_ANCHORS) {
    // Primary anchor hub node
    nodes.push({
      id: nodeId++,
      position: anchor.center.clone(),
      basePosition: anchor.center.clone(),
      scale: 2.2,
      clusterId: anchor.id,
      tier: "hub",
      phase: rand() * Math.PI * 2,
    });

    // Architectural geometric sub-structure around each anchor
    for (let i = 0; i < nodesPerCluster; i++) {
      const layer = i < 8 ? 0 : 1;
      const ringRadius = layer === 0 ? 0.55 + rand() * 0.35 : 0.95 + rand() * 0.65;
      const theta = (i / (layer === 0 ? 8 : nodesPerCluster - 8)) * Math.PI * 2 + rand() * 0.22;
      const elevation = (rand() - 0.5) * (layer === 0 ? 0.7 : 1.3);

      // Quantize angles slightly for an intentional architectural/CAD feel rather than organic blob
      const snappedTheta = Math.round(theta / (Math.PI / 6)) * (Math.PI / 6);
      const finalTheta = THREE.MathUtils.lerp(theta, snappedTheta, 0.65);

      const x = anchor.center.x + Math.cos(finalTheta) * ringRadius;
      const y = anchor.center.y + elevation;
      const z = anchor.center.z + Math.sin(finalTheta) * ringRadius;

      const pos = new THREE.Vector3(x, y, z);
      nodes.push({
        id: nodeId++,
        position: pos.clone(),
        basePosition: pos.clone(),
        scale: layer === 0 ? 1.15 : 0.65 + rand() * 0.35,
        clusterId: anchor.id,
        tier: layer === 0 ? "relay" : "lattice",
        phase: rand() * Math.PI * 2,
      });
    }
  }

  // 3. Build Connection Pathways (Primary conduits & secondary fine lattice)
  const primaryCoords: number[] = [];
  const secondaryCoords: number[] = [];
  const clusterLines: Record<ClusterId, number[]> = {
    "cluster-lighthouse": [],
    "cluster-nova": [],
    "cluster-maganta": [],
    "cluster-cab-store": [],
    "cluster-cab-eraport": [],
    "cluster-cab-ops": [],
    "cluster-dcika": [],
    "cluster-dmcatering": [],
  };
  const pulseSegments: { start: THREE.Vector3; end: THREE.Vector3; speed: number; offset: number }[] = [];

  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    let connections = 0;
    const maxConnections = a.tier === "hub" ? 7 : a.tier === "relay" ? 4 : 2;

    for (let j = i + 1; j < nodes.length; j++) {
      if (connections >= maxConnections) break;
      const b = nodes[j];
      const dist = a.basePosition.distanceTo(b.basePosition);

      const sameCluster = a.clusterId === b.clusterId;
      const isBridge =
        (a.tier === "hub" && b.tier === "hub" && dist < 4.5) ||
        (a.clusterId === "core" && b.tier === "hub" && dist < 3.6);

      if ((sameCluster && dist < 1.25) || isBridge) {
        if (a.tier === "hub" || b.tier === "hub" || isBridge) {
          primaryCoords.push(
            a.basePosition.x,
            a.basePosition.y,
            a.basePosition.z,
            b.basePosition.x,
            b.basePosition.y,
            b.basePosition.z
          );
          if (pulseSegments.length < 48 && rand() > 0.35) {
            pulseSegments.push({
              start: a.basePosition.clone(),
              end: b.basePosition.clone(),
              speed: 0.35 + rand() * 0.55,
              offset: rand(),
            });
          }
        } else {
          secondaryCoords.push(
            a.basePosition.x,
            a.basePosition.y,
            a.basePosition.z,
            b.basePosition.x,
            b.basePosition.y,
            b.basePosition.z
          );
        }

        if (a.clusterId !== "core" && a.clusterId === b.clusterId) {
          clusterLines[a.clusterId].push(
            a.basePosition.x,
            a.basePosition.y,
            a.basePosition.z,
            b.basePosition.x,
            b.basePosition.y,
            b.basePosition.z
          );
        }

        connections++;
      }
    }
  }

  const clusterLineMap = {} as Record<ClusterId, Float32Array>;
  (Object.keys(clusterLines) as ClusterId[]).forEach((k) => {
    clusterLineMap[k] = new Float32Array(clusterLines[k]);
  });

  return {
    nodes,
    primaryLinePositions: new Float32Array(primaryCoords),
    secondaryLinePositions: new Float32Array(secondaryCoords),
    clusterLineMap,
    pulseSegments,
  };
}
