import { ShaderAnimation } from "@/components/ui/shader-animation";

export default function Home() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      <div className="absolute inset-0">
        <ShaderAnimation />
      </div>
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center text-center text-white pointer-events-none p-4">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 whitespace-pre-wrap">
          Speed Closes Deals,<br />Vplume Dominates Markets
        </h1>
        <p className="text-xl md:text-2xl font-medium max-w-3xl text-white/90">
          1,000 leads before lunch, 100 calls in minutes-- not hours!
        </p>
      </div>
    </div>
  );
}
