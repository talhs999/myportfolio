"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { HandLandmarker, FilesetResolver } from '@mediapipe/tasks-vision';
import ParticleSwarm from './ParticleSwarm';
import NeuralUI from './NeuralUI';

export default function NeuralSimulation() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [statusText, setStatusText] = useState('SYSTEM STANDBY');
  
  // Simulation controls driven by neural gestures
  const [handPos, setHandPos] = useState({ x: 0, y: 0, z: 0 });
  const [speedMultiplier, setSpeedMultiplier] = useState(1.0);
  
  const landmarkerRef = useRef<HandLandmarker | null>(null);
  const requestRef = useRef<number>();

  // Initialize MediaPipe HandLandmarker
  useEffect(() => {
    async function initMediaPipe() {
      try {
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
        );
        const handLandmarker = await HandLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
            delegate: "GPU"
          },
          runningMode: "VIDEO",
          numHands: 1
        });
        landmarkerRef.current = handLandmarker;
        console.log("Neural Link Model Loaded");
      } catch (error) {
        console.error("Error loading MediaPipe model:", error);
      }
    }
    initMediaPipe();
  }, []);

  const toggleNeuralLink = async () => {
    if (isActive) {
      // Turn off
      setIsActive(false);
      setStatusText('LINK TERMINATED');
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      return;
    }

    // Turn on
    try {
      setStatusText('ESTABLISHING NEURAL LINK...');
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.addEventListener('loadeddata', predictWebcam);
      }
      setIsActive(true);
      setStatusText('NEURAL LINK ACTIVE. WAITING FOR GESTURE...');
    } catch (err) {
      console.error(err);
      setStatusText('ERROR: CAMERA ACCESS DENIED');
    }
  };

  let lastVideoTime = -1;

  const predictWebcam = () => {
    if (!videoRef.current || !landmarkerRef.current) return;
    
    let startTimeMs = performance.now();
    if (lastVideoTime !== videoRef.current.currentTime) {
      lastVideoTime = videoRef.current.currentTime;
      
      const results = landmarkerRef.current.detectForVideo(videoRef.current, startTimeMs);
      
      if (results.landmarks && results.landmarks.length > 0) {
        const landmarks = results.landmarks[0];
        
        // Robust, rotation-invariant finger extension check using distance to wrist (landmark 0)
        const getDist = (a: any, b: any) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
        const wrist = landmarks[0];
        
        const isIndexUp = getDist(landmarks[8], wrist) > getDist(landmarks[6], wrist);
        const isMiddleUp = getDist(landmarks[12], wrist) > getDist(landmarks[10], wrist);
        const isRingUp = getDist(landmarks[16], wrist) > getDist(landmarks[14], wrist);
        const isPinkyUp = getDist(landmarks[20], wrist) > getDist(landmarks[18], wrist);

        // "Open Palm: Zoom": All fingers extended
        if (isIndexUp && isMiddleUp && isRingUp && isPinkyUp) {
          setStatusText('GESTURE DETECTED: DEPTH CONTROL');
          // Map average hand scale/position to zoom
          const zoomVal = (0.5 - landmarks[0].y) * 4.0;
          setHandPos(prev => ({ ...prev, z: zoomVal }));
        }
        // "Peace Sign: Speed": Index and middle extended, others closed
        else if (isIndexUp && isMiddleUp && !isRingUp && !isPinkyUp) {
          setStatusText('GESTURE DETECTED: WARP SPEED');
          // Map x position of hand to speed
          const rawSpeed = (1.0 - landmarks[8].x) * 5.0; 
          setSpeedMultiplier(rawSpeed + 0.5);
        }
        // "Simplified Rotation": Only index finger extended
        else if (isIndexUp && !isMiddleUp) {
          setStatusText('GESTURE DETECTED: ROTATING FIELD');
          // Map x,y to rotation
          setHandPos(prev => ({
            ...prev,
            x: (landmarks[8].x - 0.5) * 2.0,
            y: (landmarks[8].y - 0.5) * 2.0
          }));
        } else {
          setStatusText('NEURAL LINK ACTIVE. WAITING FOR GESTURE...');
        }
      } else {
        setStatusText('NO SUBJECT DETECTED IN CAMERA FEED');
      }
    }
    
    if (isActive) {
      requestRef.current = requestAnimationFrame(predictWebcam);
    }
  };

  return (
    <section className="relative w-full h-screen bg-black overflow-hidden border-t border-b border-white/10">
      {/* Hidden Video element for processing */}
      <video 
        ref={videoRef}
        className="hidden"
        autoPlay 
        playsInline 
      />
      
      <NeuralUI 
        onInitialize={toggleNeuralLink} 
        isActive={isActive} 
        statusText={statusText} 
      />

      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
          <color attach="background" args={['#050505']} />
          <ambientLight intensity={0.5} />
          <ParticleSwarm handPosition={handPos} speedMultiplier={speedMultiplier} />
        </Canvas>
      </div>
    </section>
  );
}
