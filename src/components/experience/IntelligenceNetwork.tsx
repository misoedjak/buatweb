"use client";

import React, { useMemo, useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  buildArchitecturalNetwork,
  CLUSTER_ANCHORS,
} from "./networkGeometry";
import { useSceneStore } from "@/lib/store";
import { ClusterId } from "@/types/portfolio";

const COLOR_DEFAULT = new THREE.Color("#AEB8C1");
const COLOR_CORE = new THREE.Color("#F2F0EA");
const COLOR_MINT = new THREE.Color("#A6D8CD");
const COLOR_BLUE = new THREE.Color("#A6C5E4");
const COLOR_DIM = new THREE.Color("#34383D");

export default function IntelligenceNetwork({ isMobile = false }: { isMobile?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const nodesMeshRef = useRef<THREE.InstancedMesh>(null);
  const pulsesMeshRef = useRef<THREE.InstancedMesh>(null);
  const hubRingsRef = useRef<THREE.Group>(null);

  const { camera, pointer } = useThree();

  const network = useMemo(() => buildArchitecturalNetwork(isMobile), [isMobile]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tempColor = useMemo(() => new THREE.Color(), []);
  const targetCameraPos = useMemo(() => new THREE.Vector3(0, 0, 8.2), []);
  const targetLookAt = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const currentLookAt = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  // Initialize node instance matrices and colors
  useEffect(() => {
    if (!nodesMeshRef.current) return;
    network.nodes.forEach((node, idx) => {
      dummy.position.copy(node.basePosition);
      const s = node.scale * 0.042;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      nodesMeshRef.current!.setMatrixAt(idx, dummy.matrix);

      if (node.clusterId === "core") {
        nodesMeshRef.current!.setColorAt(idx, COLOR_CORE);
      } else if (
        node.clusterId === "cluster-lighthouse" ||
        node.clusterId === "cluster-cab-store"
      ) {
        nodesMeshRef.current!.setColorAt(idx, COLOR_MINT);
      } else if (
        node.clusterId === "cluster-nova" ||
        node.clusterId === "cluster-cab-eraport"
      ) {
        nodesMeshRef.current!.setColorAt(idx, COLOR_BLUE);
      } else {
        nodesMeshRef.current!.setColorAt(idx, COLOR_DEFAULT);
      }
    });
    nodesMeshRef.current.instanceMatrix.needsUpdate = true;
    if (nodesMeshRef.current.instanceColor) {
      nodesMeshRef.current.instanceColor.needsUpdate = true;
    }
  }, [network, dummy]);

  useFrame((state, delta) => {
    const {
      activeSection,
      activeCluster,
      highlightedClusters,
      scrollProgress,
      reducedMotion,
    } = useSceneStore.getState();

    const time = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    // 1. Section-driven camera choreography
    let camX = 0;
    let camY = 0;
    let camZ = isMobile ? 9.8 : 7.8;
    let lookX = isMobile ? 0 : -0.85; // Offset network slightly right on hero desktop
    let lookY = 0;
    let lookZ = 0;

    if (activeSection === "hero") {
      camX = 0.2;
      camY = 0.15;
      camZ = isMobile ? 9.6 : 7.6;
      lookX = isMobile ? 0 : -1.05;
      lookY = 0.1;
    } else if (activeSection === "introduction") {
      camX = -0.35;
      camY = 0.25;
      camZ = isMobile ? 8.5 : 6.1;
      lookX = 0;
      lookY = 0.05;
    } else if (activeSection === "work") {
      camX = 0;
      camY = 0;
      camZ = isMobile ? 9.2 : 7.1;
      lookX = 0;
      lookY = 0;
    } else if (activeSection === "capabilities") {
      camX = 0.6;
      camY = 0.45;
      camZ = isMobile ? 9.0 : 6.8;
      lookX = -0.25;
      lookY = 0;
    } else if (activeSection === "experience" || activeSection === "toolkit") {
      camX = 0;
      camY = 1.1;
      camZ = isMobile ? 9.5 : 7.9;
      lookX = 0.4;
      lookY = -0.2;
    } else if (activeSection === "lab") {
      camX = -0.5;
      camY = -0.35;
      camZ = isMobile ? 8.8 : 6.5;
      lookX = 0.2;
      lookY = -0.1;
    } else if (activeSection === "contact") {
      camX = 0;
      camY = 0;
      camZ = isMobile ? 8.8 : 6.9;
      lookX = 0;
      lookY = 0;
    }

    // If a specific project cluster is hovered/active, gently bias camera toward it
    if (activeCluster) {
      const anchor = CLUSTER_ANCHORS.find((a) => a.id === activeCluster);
      if (anchor) {
        camX += anchor.center.x * 0.28;
        camY += anchor.center.y * 0.28;
        camZ -= 0.65;
        lookX = THREE.MathUtils.lerp(lookX, anchor.center.x * 0.35, 0.6);
        lookY = THREE.MathUtils.lerp(lookY, anchor.center.y * 0.35, 0.6);
      }
    }

    // Subtle pointer parallax
    const ptrX = reducedMotion ? 0 : pointer.x * 0.45;
    const ptrY = reducedMotion ? 0 : pointer.y * 0.35;

    targetCameraPos.set(camX + ptrX, camY + ptrY, camZ);
    camera.position.lerp(targetCameraPos, dt * 2.4);

    targetLookAt.set(lookX, lookY, lookZ);
    currentLookAt.lerp(targetLookAt, dt * 2.6);
    camera.lookAt(currentLookAt);

    // 2. Group rotation & scroll progression
    if (groupRef.current) {
      const baseRotY =
        (reducedMotion ? 0 : time * 0.045) +
        scrollProgress * Math.PI * 0.85 +
        ptrX * 0.18;
      const baseRotX =
        Math.sin(reducedMotion ? 0 : time * 0.08) * 0.08 +
        (scrollProgress - 0.5) * 0.35 -
        ptrY * 0.12;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        baseRotY,
        dt * 2.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        baseRotX,
        dt * 2.5
      );
    }

    // 3. Update Instanced Nodes (subtle breathing + cluster emphasis)
    if (nodesMeshRef.current) {
      const hasFocus = Boolean(activeCluster) || highlightedClusters.length > 0;

      for (let i = 0; i < network.nodes.length; i++) {
        const node = network.nodes[i];
        const isClusterActive =
          node.clusterId !== "core" &&
          (node.clusterId === activeCluster ||
            highlightedClusters.includes(node.clusterId as ClusterId));

        const drift = reducedMotion
          ? 0
          : Math.sin(time * 0.9 + node.phase) * 0.035;

        dummy.position.set(
          node.basePosition.x,
          node.basePosition.y + drift,
          node.basePosition.z
        );

        let scaleMultiplier = 1;
        if (isClusterActive) {
          scaleMultiplier = 1.48;
        } else if (hasFocus && node.clusterId !== "core") {
          scaleMultiplier = 0.72;
        }

        const s = node.scale * 0.042 * scaleMultiplier;
        dummy.scale.set(s, s, s);
        dummy.rotation.set(
          reducedMotion ? 0 : time * 0.2 + node.phase,
          reducedMotion ? 0 : time * 0.3 + node.phase,
          0
        );
        dummy.updateMatrix();
        nodesMeshRef.current.setMatrixAt(i, dummy.matrix);

        // Dynamic color emphasis
        if (isClusterActive) {
          tempColor.copy(
            node.clusterId === "cluster-nova" ||
              node.clusterId === "cluster-cab-eraport"
              ? COLOR_BLUE
              : COLOR_MINT
          );
          nodesMeshRef.current.setColorAt(i, tempColor);
        } else if (hasFocus && node.clusterId !== "core") {
          nodesMeshRef.current.setColorAt(i, COLOR_DIM);
        } else if (node.clusterId === "core") {
          nodesMeshRef.current.setColorAt(i, COLOR_CORE);
        } else {
          nodesMeshRef.current.setColorAt(i, COLOR_DEFAULT);
        }
      }

      nodesMeshRef.current.instanceMatrix.needsUpdate = true;
      if (nodesMeshRef.current.instanceColor) {
        nodesMeshRef.current.instanceColor.needsUpdate = true;
      }
    }

    // 4. Update traveling signal pulses along architectural conduits
    if (pulsesMeshRef.current && !reducedMotion) {
      for (let i = 0; i < network.pulseSegments.length; i++) {
        const seg = network.pulseSegments[i];
        const progress = (time * seg.speed + seg.offset) % 1;
        dummy.position.lerpVectors(seg.start, seg.end, progress);
        const pulseScale = Math.sin(progress * Math.PI) * 0.028;
        dummy.scale.set(pulseScale, pulseScale, pulseScale);
        dummy.updateMatrix();
        pulsesMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      pulsesMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    // 5. Rotate architectural rings on the 6 cluster anchors
    if (hubRingsRef.current && !reducedMotion) {
      hubRingsRef.current.children.forEach((child, idx) => {
        child.rotation.z = time * (idx % 2 === 0 ? 0.18 : -0.18);
        child.rotation.x = Math.sin(time * 0.3 + idx) * 0.25;
      });
    }
  });

  const activeClusterState = useSceneStore((s) => s.activeCluster);
  const highlightedClustersState = useSceneStore((s) => s.highlightedClusters);

  return (
    <group ref={groupRef}>
      {/* Ambient & Directional Architectural Lighting */}
      <ambientLight intensity={0.75} />
      <directionalLight position={[6, 8, 5]} intensity={1.2} color="#F2F0EA" />
      <pointLight position={[-4, 3, 2]} intensity={0.9} color="#A6D8CD" distance={14} />
      <pointLight position={[4, -3, 2]} intensity={0.8} color="#A6C5E4" distance={14} />

      {/* 1. Instanced Architectural Nodes (Octahedrons) */}
      <instancedMesh
        ref={nodesMeshRef}
        args={[undefined, undefined, network.nodes.length]}
      >
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          roughness={0.25}
          metalness={0.65}
          emissive="#15181B"
          emissiveIntensity={0.35}
        />
      </instancedMesh>

      {/* 2. Instanced Data Signal Pulses */}
      <instancedMesh
        ref={pulsesMeshRef}
        args={[undefined, undefined, network.pulseSegments.length]}
      >
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#A6D8CD" transparent opacity={0.85} />
      </instancedMesh>

      {/* 3. Primary Architectural Conduits */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[network.primaryLinePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#AEB8C1"
          transparent
          opacity={activeClusterState ? 0.16 : 0.32}
        />
      </lineSegments>

      {/* 4. Secondary Fine Lattice Filaments */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[network.secondaryLinePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#34383D"
          transparent
          opacity={activeClusterState ? 0.14 : 0.28}
        />
      </lineSegments>

      {/* 5. Cluster-Specific Highlighted Pathways */}
      {CLUSTER_ANCHORS.map((anchor) => {
        const isHighlighted =
          activeClusterState === anchor.id ||
          highlightedClustersState.includes(anchor.id);
        const positions = network.clusterLineMap[anchor.id];
        if (!positions || positions.length === 0) return null;

        return (
          <lineSegments key={anchor.id}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[positions, 3]}
              />
            </bufferGeometry>
            <lineBasicMaterial
              color={anchor.color}
              transparent
              opacity={isHighlighted ? 0.88 : 0.08}
            />
          </lineSegments>
        );
      })}

      {/* 6. Suspended Architectural Framing Rings around the 6 Cluster Hubs */}
      <group ref={hubRingsRef}>
        {CLUSTER_ANCHORS.map((anchor) => {
          const isHighlighted =
            activeClusterState === anchor.id ||
            highlightedClustersState.includes(anchor.id);

          return (
            <group
              key={anchor.id}
              position={[anchor.center.x, anchor.center.y, anchor.center.z]}
              scale={isHighlighted ? 1.25 : 0.9}
            >
              <mesh>
                <ringGeometry args={[0.38, 0.4, 6]} />
                <meshBasicMaterial
                  color={isHighlighted ? anchor.color : "#34383D"}
                  side={THREE.DoubleSide}
                  transparent
                  opacity={isHighlighted ? 0.75 : 0.28}
                  wireframe
                />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.62, 0.635, 24]} />
                <meshBasicMaterial
                  color={isHighlighted ? anchor.color : "#AEB8C1"}
                  side={THREE.DoubleSide}
                  transparent
                  opacity={isHighlighted ? 0.45 : 0.12}
                />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* 7. Subtle Central Axis Reference Datum Lines */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[
              new Float32Array([
                0, -3.6, 0, 0, 3.6, 0,
                -4.2, 0, 0, 4.2, 0, 0,
              ]),
              3,
            ]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#34383D" transparent opacity={0.18} />
      </lineSegments>
    </group>
  );
}
