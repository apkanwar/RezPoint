export default function BackgroundLayers({ layers }) {
  const gradient =
    layers?.gradient ??
    "radial-gradient(ellipse 70% 55% at 5% 0%, rgba(0,153,255,0.09) 0%, transparent 65%), " +
      "radial-gradient(ellipse 55% 45% at 100% 90%, rgba(0,193,255,0.07) 0%, transparent 60%), " +
      "radial-gradient(ellipse 40% 35% at 55% 50%, rgba(0,153,255,0.04) 0%, transparent 70%)";

  const gridImage =
    layers?.gridImage ??
    "linear-gradient(rgba(0,100,200,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(0,100,200,0.035) 1px, transparent 1px)";

  const gridSize = layers?.gridSize ?? "48px 48px";

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <div
        className="absolute inset-0"
        style={{
          background: gradient,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: gridImage,
          backgroundSize: gridSize,
        }}
      />
    </div>
  );
}
