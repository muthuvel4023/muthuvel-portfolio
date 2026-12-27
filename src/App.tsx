import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Content from './components/Content';
import Contact from './components/Contact';
import { profile } from './data/profile';

export default function App() {
  return (
    <>
      <Navbar />
      <main><Hero /><Content /><Contact /></main>
      <footer className="border-t border-line py-6 text-center text-sm text-mist">© {new Date().getFullYear()} {profile.name}</footer>
    </>
  );
}
