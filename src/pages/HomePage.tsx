import { Counter } from '../components/Counter';
import { MobileNav } from '../components/MobileNav';

export function HomePage() {
  return (
    <>
      <main className="flex-grow flex items-center justify-center px-4 pt-20 pb-12">
        <Counter />
      </main>
      <MobileNav />
    </>
  );
}
