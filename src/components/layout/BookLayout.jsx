import Navbar from './Navbar';
import Footer from './Footer';

export default function BookLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EA] text-[#1E1B18]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
