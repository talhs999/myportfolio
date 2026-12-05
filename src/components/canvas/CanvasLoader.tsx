"use client";
import { Html, useProgress } from '@react-three/drei';

export default function CanvasLoader() {
  const { progress } = useProgress();
  return (
    <Html
      as="div"
      center
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
      }}
    >
      <span className="w-8 h-8 rounded-full border-2 border-[#22d3ee] border-t-transparent animate-spin" />
      <p className="text-xs text-[#67e8f9] font-semibold mt-3">
        {progress.toFixed(0)}%
      </p>
    </Html>
  );
}
