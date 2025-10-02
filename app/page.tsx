import ChatBot from "./components/ChatBot";
import SplashCursor from "./components/SplashCursor";

export default function Home() {
  return (
    <main className="relative min-h-screen flex items-center justify-center p-8 bg-black overflow-hidden">
      <SplashCursor />
      <div className="relative z-10">
        <ChatBot />
      </div>
    </main>
  );
}
