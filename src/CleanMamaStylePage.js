import React, { useState } from 'react';
import { FaFacebook, FaInstagram, FaPinterest } from "react-icons/fa";
import { 
  Download, Calendar, CheckCircle2, Mail, 
  Menu, Search, Instagram, Facebook, Pinterest 
} from 'lucide-react';
import { Link } from "react-router-dom";

const CleanMamaStylePage = () => {
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-[#f9fbfb] font-sans text-gray-700 flex flex-col">
      
      {/* --- 1. HEADER (Navigation) --- */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
          {/* Mobile Menu Icon */}
          <button className="lg:hidden p-2"><Menu size={24} /></button>
          
          {/* Logo Center */}
          <div className="text-center cursor-pointer">
            <h1 className="text-2xl md:text-3xl font-serif tracking-[0.2em] text-[#7fb3b3] uppercase leading-none">
              Little Joys
            </h1>
            <span className="text-[10px] uppercase tracking-[0.3em] text-gray-400">Home & Baby Organizing</span>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-widest font-medium">
            <Link to="/" className="hover:text-[#7fb3b3] transition">Home</Link>
            <Link to="/blog" className="hover:text-[#7fb3b3] transition">Blog</Link>
            <Link to="/printables" className="hover:text-[#7fb3b3] transition text-[#7fb3b3]">Free Printables</Link>
            <Link to="/shop" className="hover:text-[#7fb3b3] transition font-bold text-pink-400">Shop</Link>
          </nav>

          {/* Search Icon */}
          <button className="p-2 text-gray-400 hover:text-[#7fb3b3]"><Search size={20} /></button>
        </div>
      </header>

      {/* --- 2. MAIN CONTENT --- */}
      <main className="flex-grow max-w-4xl mx-auto px-4 py-12">
        {/* Title Section */}
        <section className="text-center mb-16">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#7fb3b3] font-bold">April 2026 Edition</span>
          <h2 className="text-4xl md:text-5xl font-light mt-4 mb-6 text-gray-800 font-serif">
            Lịch Chăm Sóc Bé Miễn Phí
          </h2>
          <div className="w-16 h-[1px] bg-[#7fb3b3] mx-auto mb-6"></div>
          <p className="text-md text-gray-500 italic max-w-xl mx-auto leading-relaxed">
            "Chào tháng 4 với sự chuẩn bị kỹ lưỡng nhất cho bé yêu và tổ ấm của bạn."
          </p>
        </section>

        {/* Content Body (Bố cục 2 cột giống Clean Mama) */}
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div className="md:col-span-2 space-y-6">
            <p className="text-gray-600 leading-7">
              Chào mừng bạn đến với chuyên mục quà tặng tháng 4! Như thường lệ, mình đã thiết kế một bản lộ trình 
              giúp các mẹ bỉm sữa quản lý thời gian hút sữa, dọn dẹp và chăm sóc bé một cách khoa học nhất.
            </p>
            <div className="bg-white p-8 rounded-sm border border-gray-100 shadow-sm">
               <h3 className="text-lg font-serif mb-4 italic">Điểm nhấn trong tháng 4:</h3>
               <ul className="space-y-3 text-sm italic">
                 <li>• Tổng vệ sinh đồ chơi bằng hơi nước.</li>
                 <li>• Kiểm tra hạn sử dụng các loại thực phẩm ăn dặm.</li>
                 <li>• Lên danh sách đồ đi chơi cho kỳ nghỉ lễ sắp tới.</li>
               </ul>
            </div>
          </div>

          {/* Sidebar Opt-in (Lead Magnet) */}
          <aside className="bg-[#f0f7f7] p-8 text-center rounded-sm">
            <Mail className="mx-auto mb-4 text-[#7fb3b3]" size={32} strokeWidth={1.5} />
            <h4 className="font-serif text-xl mb-3">Tải về miễn phí</h4>
            <p className="text-xs text-gray-500 mb-6 leading-5">
              Để lại Gmail để nhận bộ lịch PDF chất lượng cao có thể in ra ngay.
            </p>
            <input 
              type="email" 
              placeholder="Email của bạn..." 
              className="w-full p-3 rounded-none mb-3 border border-gray-200 text-sm focus:outline-none focus:border-[#7fb3b3]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="w-full bg-[#7fb3b3] text-white py-3 text-xs uppercase tracking-widest hover:bg-gray-800 transition-colors">
              Nhận lịch tháng 4
            </button>
          </aside>
        </div>
      </main>

      {/* --- 3. FOOTER --- */}
      <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* About Column */}
          <div className="text-center md:text-left">
            <h5 className="text-xs uppercase tracking-widest font-bold mb-6 text-gray-800">Về Little Joys</h5>
            <p className="text-xs text-gray-500 leading-6">
              Chúng tôi cung cấp các giải pháp sắp xếp nhà cửa và chăm sóc bé yêu theo phong cách tối giản, 
              giúp mẹ bỉm tận hưởng cuộc sống hạnh phúc hơn.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="text-center">
            <h5 className="text-xs uppercase tracking-widest font-bold mb-6 text-gray-800">Quick Links</h5>
            <div className="flex flex-col gap-3 text-xs text-gray-500 underline underline-offset-4 decoration-gray-200">
              <a href="#" className="hover:text-[#7fb3b3]">About Me</a>
              <a href="#" className="hover:text-[#7fb3b3]">Amazon Favorites</a>
              <a href="#" className="hover:text-[#7fb3b3]">Privacy Policy</a>
              <a href="#" className="hover:text-[#7fb3b3]">Contact</a>
            </div>
          </div>

          {/* Social Connect Column */}
          <div className="text-center md:text-right">
            <h5 className="text-xs uppercase tracking-widest font-bold mb-6 text-gray-800">Connect With Me</h5>
            <div className="flex justify-center md:justify-end gap-4 text-gray-400">
             <div className="flex gap-3 items-center">
                <FaFacebook size={20} />
                <FaInstagram size={20} />
                <FaPinterest size={20} />
            </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="max-w-6xl mx-auto px-4 border-t border-gray-50 pt-8 text-center text-[10px] text-gray-400 uppercase tracking-widest">
          <p>© 2026 Little Joys Organizing. All rights reserved.</p>
          <p className="mt-2 text-gray-300">
            As an Amazon Associate I earn from qualifying purchases.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default CleanMamaStylePage;