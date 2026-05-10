

export default function GlobalBackground() {
  return (
    <div className="fixed inset-0 z-0 bg-[#0a0612] overflow-hidden pointer-events-none">
      {/* Top Left Glow */}
      <div className="absolute top-0 left-[-10%] w-[50%] h-[50%] bg-[#4c1d95]/20 blur-[120px] rounded-full hidden lg:block" />

      {/* Hero-to-About Transition Glow */}
      <div className="absolute top-[80vh] left-1/2 -translate-x-1/2 w-[70%] h-[40%] bg-[#5b21b6]/20 blur-[150px] rounded-full" />

      {/* Mid Right Glow */}
      <div className="absolute top-[25%] right-0 w-[50%] h-[50%] bg-[#5b21b6]/15 blur-[120px] rounded-full hidden lg:block lg:translate-x-[20%]" />

      {/* Mid Left Glow */}
      <div className="absolute top-[50%] left-[-10%] w-[50%] h-[50%] bg-[#4c1d95]/15 blur-[120px] rounded-full hidden lg:block" />

      {/* Bottom Right Glow */}
      <div className="absolute top-[75%] right-0 w-[50%] h-[50%] bg-[#5b21b6]/20 blur-[120px] rounded-full hidden lg:block lg:translate-x-[20%]" />

      {/* Bottom Center Glow */}
      <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[60%] h-[40%] bg-[#4c1d95]/20 blur-[120px] rounded-full hidden lg:block" />

      {/* Subtle Noise Texture */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}
