"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleToggleAnimation = () => {
    const modelViewer = document.querySelector('model-viewer');
    if (modelViewer) {
      modelViewer.animationName = modelViewer.animationName ? null : modelViewer.availableAnimations?.[0];
    }
  };

  const handleResetCamera = () => {
    const modelViewer = document.querySelector('model-viewer');
    if (modelViewer) {
      modelViewer.cameraOrbit = '45deg 75deg 2m';
    }
  };

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start w-full max-w-4xl">

        <div className="text-center sm:text-left">
          <h1 className="text-2xl sm:text-3xl font-bold mb-4">
            Office Chair
          </h1>
        </div>

        {/* 3D Model Viewer Section */}
        <div className="w-full max-w-2xl">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-1 shadow-lg">
            {isClient ? (
              <model-viewer
                src="./assets/chair.glb"
                alt="Office-Chair"
                auto-rotate
                camera-controls
                ar
                style={{
                  width: '100%',
                  height: '400px',
                  backgroundColor: '#f8f9fa',
                  borderRadius: '8px'
                }}
              />
            ) : (
              <div className="w-full h-[400px] bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                <div className="text-gray-500 dark:text-gray-400">Loading 3D model...</div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}