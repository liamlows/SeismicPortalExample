import HomeLoginButtons from "@/components/modules/home-login-buttons";
import { Earth } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center gap-4 text-center">
      <div>
        <Earth className="size-28" />
      </div>
      <div className="space-y-2">
        <h1 className="text-3xl">Welcome To The Seismic Site!</h1>
        <h2 className="text-xl">
          Explore around to find some cool seismic data!
        </h2>
        <HomeLoginButtons />
      </div>
    </div>
  );
}
