"use client";

import { useEffect, useState } from "react";

const assets = [
  {
    label: "Office Chair",
    src: "./assets/chair.glb",
  },
  {
    label: "Pen Stand",
    src: "./assets/Penstand.glb",
  },
  {
    label: "Origami Lamp",
    src: "./assets/origami_lamp.glb",
  },
  {
    label: "Stool",
    src: "./assets/Stool.glb",
  },
  {
    label: "Study Lamp",
    src: "./assets/Study_Lamp.glb",
  },
  {
    label: "Cajon",
    src: "./assets/Cajon.glb",
  }
]

export default function Home() {
  const [isClient, setIsClient] = useState(false);
  const [currentAsset, setCurrentAsset] = useState(assets[0]);

  useEffect(() => {
    setIsClient(true);
    setCurrentAsset(assets[0]);
  }, []);


  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start w-full max-w-4xl">

        {/* Title */}
        <div className="text-center sm:text-left">
          <h1 className="text-2xl sm:text-3xl font-bold mb-4">
            {currentAsset.label}
          </h1>
        </div>

        {/* Buttons to switch models */}
        <div className="flex flex-wrap gap-4 mb-6">
          {assets.map((asset) => (
            <button
              key={asset.src}
              onClick={() => setCurrentAsset(asset)}
              className={`shadow-sm transition-all duration-200 
        ${currentAsset.src === asset.src
                  ? "bg-blue-600 text-white border-blue-600 shadow-md"
                  : "bg-white text-gray-800 border-gray-300 hover:bg-gray-100 active:scale-95"
                }`}
            >
              {asset.label}
            </button>
          ))}
        </div>


        {/* 3D Model Viewer Section */}
        <div className="w-full max-w-2xl">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-1 shadow-lg">
            {isClient ? (
              <model-viewer
                src={currentAsset.src}
                alt={currentAsset.label}
                auto-rotate
                camera-controls
                ar
                style={{
                  width: "100%",
                  height: "400px",
                  backgroundColor: "#f8f9fa",
                  borderRadius: "8px",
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