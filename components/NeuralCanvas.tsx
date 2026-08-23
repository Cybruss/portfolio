"use client";
import { useRef, useState, useEffect } from "react";

export default function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [result, setResult] = useState<{ prediction: number; confidence: number } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Initialize a pure black canvas (MNIST format)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "black";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  }, []);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx) {
      ctx.beginPath();
      ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
      setIsDrawing(true);
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx) {
      ctx.strokeStyle = "white";
      ctx.lineWidth = 18; 
      ctx.lineCap = "round";
      ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
      ctx.stroke();
    }
  };

  const stopDrawing = () => setIsDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "black";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    setResult(null);
  };

  const predictDigit = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setIsLoading(true);
    
    // Mathematically downscale to 28x28
    const scaledCanvas = document.createElement("canvas");
    scaledCanvas.width = 28;
    scaledCanvas.height = 28;
    const ctx = scaledCanvas.getContext("2d");
    ctx?.drawImage(canvas, 0, 0, 28, 28);
    
    const imageData = ctx?.getImageData(0, 0, 28, 28).data;
    const pixels = [];
    if (imageData) {
      for (let i = 0; i < imageData.length; i += 4) {
        pixels.push(imageData[i] / 255.0);
      }
    }

    try {
      // Points to your local FastAPI server
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pixels }),
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("API Error:", error);
      alert("Make sure your FastAPI server is running!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full h-full bg-navy/50 backdrop-blur-sm p-4 rounded-md">
      <div className="flex gap-6 w-full max-w-[280px]">
        {/* The Canvas */}
        <div className="flex-shrink-0 relative">
          <canvas
            ref={canvasRef}
            width={280}
            height={280}
            className="border-2 border-green/30 rounded-md cursor-crosshair shadow-lg shadow-green/10"
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
          />
        </div>

        {/* The Controls & Results Side Panel */}
        <div className="flex flex-col justify-center gap-4 w-full">
          <button 
            onClick={predictDigit} 
            disabled={isLoading}
            className="bg-green text-navy font-bold font-mono py-2 px-4 rounded hover:bg-green/80 transition-colors w-full"
          >
            {isLoading ? "..." : "Predict"}
          </button>
          <button 
            onClick={clearCanvas} 
            className="border border-green text-green font-mono py-2 px-4 rounded hover:bg-green/10 transition-colors w-full"
          >
            Clear
          </button>

          {/* Results Output */}
          <div className="mt-4 text-center h-[80px]">
            {result ? (
              <>
                <p className="text-lightest-slate text-sm font-mono mb-1">Network says:</p>
                <p className="text-4xl font-bold text-green">{result.prediction}</p>
                <p className="text-xs text-slate mt-1">
                  {(result.confidence * 100).toFixed(1)}% confidence
                </p>
              </>
            ) : (
              <p className="text-xs text-slate/50 font-mono mt-8">Draw a digit 0-9</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}