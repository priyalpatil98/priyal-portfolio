export default function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Floating clouds */}
      <div className="cloud absolute top-20 left-10 w-20 h-12 opacity-20 animate-float"></div>
      <div
        className="cloud absolute top-40 right-20 w-16 h-10 opacity-15 animate-float"
        style={{ animationDelay: "2s" }}
      ></div>
      <div
        className="cloud absolute bottom-40 left-1/4 w-24 h-14 opacity-10 animate-float"
        style={{ animationDelay: "4s" }}
      ></div>

      {/* Network connection lines */}
      <div className="absolute top-1/3 left-0 w-full h-0.5 network-line opacity-30"></div>
      <div
        className="absolute bottom-1/3 left-0 w-full h-0.5 network-line opacity-20"
        style={{ animationDelay: "1s" }}
      ></div>
    </div>
  );
}
