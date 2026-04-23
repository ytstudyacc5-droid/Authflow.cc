import SuccessCard from "@/components/SuccessCard";
import Image from "next/image";

export default function SuccessPage() {
  return (
    <div className="spark-bg flex min-h-screen items-center justify-center px-6 py-10">
      <div className="grid w-full max-w-4xl items-center gap-8 md:grid-cols-2">
        <SuccessCard />
        <Image
          src="/hero-shield.svg"
          alt="Security shield"
          width={760}
          height={520}
          className="floating w-full rounded-3xl border border-brand-border/80"
        />
      </div>
    </div>
  );
}
