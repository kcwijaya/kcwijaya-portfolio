import { HeroBanner } from '@/components/HeroBanner';
import { Navbar } from '@/components/Navbar';

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans">
      <main className="flex flex-1 w-full flex-col items-center py-8 px-8 sm:items-start">
        <Navbar />
        <HeroBanner />
      </main>
    </div>
  );
}
