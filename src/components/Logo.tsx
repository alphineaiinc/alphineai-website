import Image from "next/image";

export default function Logo() {
  return (
    <div className="text-2xl font-bold hero-glow sparkle">
      <Image src="/logo.png" alt="Alphine AI Logo" width={48} height={48} className="inline-block align-middle" /> Alphine
    </div>
  );
}
