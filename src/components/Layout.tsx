import { ReactNode } from "react";
import Header from "./Header";
import FloatingParticles from "./FloatingParticles";

interface LayoutProps {
  children: ReactNode;
  showParticles?: boolean;
}

export default function Layout({ children, showParticles = true }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-white">
      {showParticles && <FloatingParticles />}
      <Header />
      <main className="relative z-10">
        {children}
      </main>
    </div>
  );
}