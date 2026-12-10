import { useEffect, useRef } from "react";
import { drawTopology } from "./drawTopology";

export function Topology() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;

    const draw = () => drawTopology(canvas, context);
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="topology">
      <div className="figure-title"><span><i /> СХЕМА СЕТИ</span><span>КЛИЕНТ / СЕРВЕР</span></div>
      <canvas ref={canvasRef} width="640" height="420" aria-hidden="true" />
      <figcaption><span className="legend-line" /> Условный путь пакета между узлами</figcaption>
    </figure>
  );
}
