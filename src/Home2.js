import React, { useState } from 'react';
// import { Search, Baby, Calculator, Activity, Star, ClipboardList, ShoppingCart } from 'lucide-react';
import * as Lucide from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('pregnancy');

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* HEADER */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-pink-400 rounded-full flex items-center justify-center text-white font-bold">MB</div>
            <h1 className="text-xl font-bold text-pink-600 uppercase tracking-tight">Mom & Baby Active</h1>
          </div>
          
          <nav className="hidden md:flex space-x-6 font-medium text-sm">
            <a href="#" className="hover:text-pink-500">HÀNH TRÌNH MANG THAI</a>
            <a href="#" className="hover:text-pink-500">NUÔI CON KHỎE MẠNH</a>
            <a href="#" className="hover:text-pink-500 relative">
              CÔNG CỤ TIỆN ÍCH
              <span className="absolute -top-3 -right-4 bg-orange-500 text-[10px] text-white px-1 rounded">HOT</span>
            </a>
            <a href="#" className="hover:text-pink-500">TRA CỨU CHỈ SỐ</a>
          </nav>

          <div className="relative">
            <input type="text" placeholder="Tìm kiếm kiến thức..." className="pl-10 pr-4 py-2 bg-slate-100 rounded-full text-sm w-64 focus:outline-none focus:ring-2 focus:ring-pink-300" />
            <Lucide.Search className="absolute left-3 top-2.5 text-slate-400 w-4 h-4" />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN - CONTENT */}
        <div className="lg:col-span-8 space-y-10">
          
          {/* HERO BANNER */}
          <section className="relative rounded-3xl overflow-hidden bg-orange-50 h-[350px] flex items-center">
            <div className="absolute inset-0 z-0">
              <img src="https://images.unsplash.com/photo-1555252333-9f8e92e65ee9?auto=format&fit=crop&q=80&w=1000" alt="Hero" className="w-full h-full object-cover opacity-60" />
            </div>
            <div className="relative z-10 p-10 max-w-lg">
              <h2 className="text-3xl font-bold mb-4">ĐỒNG HÀNH CÙNG MẸ TRONG HÀNH TRÌNH THIÊNG LIÊNG NHẤT</h2>
              <p className="text-slate-600 mb-6 font-medium">Chia sẻ kinh nghiệm thực tế & Công cụ theo dõi sức khỏe hàng đầu cho mẹ bỉm.</p>
              <div className="flex gap-4">
                <button className="bg-pink-500 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-pink-600 transition">Tính Ngày Dự Sinh</button>
                <button className="bg-blue-500 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-blue-600 transition">Tính Lượng Sữa</button>
              </div>
            </div>
          </section>

          {/* SMART WIDGETS */}
          <section>
            <h3 className="text-center font-bold text-slate-500 mb-6 tracking-widest uppercase">Smart Widgets</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Tính Ngày Dự Sinh', icon: <Lucide.Calculator />, color: 'bg-red-50 text-red-500' },
                { label: 'Tính Lượng Sữa', icon: <Lucide.Baby />, color: 'bg-blue-50 text-blue-500' },
                { label: 'Thông Số Thai Nhi', icon: <Lucide.Activity />, color: 'bg-orange-50 text-orange-500' },
                { label: 'Thông Số Của Bé', icon: <Lucide.Baby />, color: 'bg-green-50 text-green-500' },
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center text-center space-y-4">
                  <div className={`p-4 rounded-2xl ${item.color}`}>{item.icon}</div>
                  <span className="font-bold text-sm leading-tight">{item.label}</span>
                  <button className="text-xs bg-pink-100 text-pink-600 px-4 py-1.5 rounded-full font-bold">Dùng Ngay</button>
                </div>
              ))}
            </div>
          </section>

          {/* COMBO ĐI SINH MÙA HÈ (New Section) */}
          <section className="bg-white p-8 rounded-3xl shadow-sm border border-orange-100">
            <h3 className="text-2xl font-bold text-center mb-8 uppercase text-slate-700">Cẩm Nang: Giỏ Đồ Đi Sinh Mùa Hè Đầy Đủ Nhất</h3>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="bg-blue-50 rounded-2xl p-4">
                <img src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=600" alt="Hospital Bag" className="rounded-xl shadow-md" />
              </div>
              <div className="space-y-4">
                <h4 className="font-bold text-lg flex items-center gap-2"><Lucide.ClipboardList className="text-pink-500" /> Checklist Nhanh:</h4>
                <ul className="space-y-2 text-slate-600 font-medium">
                  <li>• Áo cotton mỏng nhẹ cho bé (5-7 cái)</li>
                  <li>• Quạt cầm tay mini cho mẹ</li>
                  <li>• Khăn sô sợi tre kháng khuẩn</li>
                  <li>• Bình nước cá nhân (mùa hè cần bù nước)</li>
                </ul>
                <button className="w-full bg-orange-500 text-white py-3 rounded-xl font-bold mt-4 flex items-center justify-center gap-2 hover:bg-orange-600 transition uppercase">
                  <Lucide.ShoppingCart size={20} /> Tải Checklist Đi Sinh
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN - SIDEBAR */}
        <aside className="lg:col-span-4 space-y-8">
          
          {/* TRACKING BOX */}
          <div className="bg-white rounded-3xl shadow-md overflow-hidden border border-slate-100">
            <div className="p-6 text-center">
              <h4 className="font-bold text-slate-500 text-sm tracking-tighter uppercase mb-4">Bé yêu của bạn đang ở giai đoạn nào?</h4>
              <div className="flex bg-slate-100 rounded-xl p-1 mb-6">
                <button 
                  onClick={() => setActiveTab('pregnancy')}
                  className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${activeTab === 'pregnancy' ? 'bg-pink-400 text-white shadow-sm' : 'text-slate-500'}`}>
                  MẸ BẦU (TUẦN)
                </button>
                <button 
                  onClick={() => setActiveTab('baby')}
                  className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${activeTab === 'baby' ? 'bg-blue-400 text-white shadow-sm' : 'text-slate-500'}`}>
                  BÉ SƠ SINH (THÁNG)
                </button>
              </div>

              {/* Weekly Slider Preview */}
              <div className="flex justify-between items-center mb-6 px-4">
                <span className="text-slate-400 font-bold">10</span>
                <span className="text-slate-400 font-bold">11</span>
                <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold ring-4 ring-pink-100">12</div>
                <span className="text-slate-400 font-bold">13</span>
                <span className="text-slate-400 font-bold">14</span>
              </div>

              <div className="bg-pink-50 rounded-2xl p-6 text-left relative overflow-hidden">
                 <div className="relative z-10">
                    <p className="text-xs font-bold text-pink-400 uppercase mb-2">Thông số thai nhi tuần 12</p>
                    <p className="text-sm font-medium leading-relaxed">• Chiều dài (CRL): <span className="font-bold text-slate-800">5.4 cm</span></p>
                    <p className="text-sm font-medium leading-relaxed">• Cân nặng: <span className="font-bold text-slate-800">~15g</span></p>
                    <div className="mt-4 p-3 bg-white rounded-xl border border-pink-100 shadow-sm">
                      <p className="text-[11px] text-pink-600 font-bold">LỜI KHUYÊN:</p>
                      <p className="text-xs text-slate-600">Giai đoạn quan trọng để đo độ mờ da gáy. Mẹ nhớ đặt lịch khám nhé!</p>
                    </div>
                 </div>
                 <div className="absolute -bottom-4 -right-4 opacity-10">
                   <Lucide.Baby size={100} />
                 </div>
              </div>
            </div>
          </div>

          {/* FEATURED ARTICLES */}
          {/* SECTION: CẨM NANG NỔI BẬT (FULL WIDTH) */}

  {/* 1. Phần Main Content (Chứa Smart Widgets và Giỏ đồ đi sinh) */}
<div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8">
  <div className="lg:col-span-8 space-y-8">
     {/* SMART WIDGETS NẰM Ở ĐÂY */}
     {/* GIỎ ĐỒ ĐI SINH NẰM Ở ĐÂY */}
  </div>

  <div className="lg:col-span-4">
     {/* SIDEBAR (NẾU CÓ) */}
  </div>
</div>

{/* 2. PHẦN CẨM NANG NỔI BẬT - PHẢI NẰM RIÊNG BIỆT Ở ĐÂY */}
<section className="w-full bg-transparent py-12">
  <div className="max-w-7xl mx-auto px-4">
    <h3 className="text-2xl font-bold text-center mb-10 uppercase">Cẩm nang nổi bật</h3>
    
    {/* Grid này sẽ tự động chia 2 cột ngang trên máy tính */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      
      {/* KHỐI GÓC MẸ BẦU (HỒNG) */}
      <div className="bg-[#f8d7da] p-6 rounded-[35px]">
         <h4 className="text-center font-bold mb-4 uppercase">Góc Mẹ Bầu</h4>
         <div className="space-y-4">
            {/* Các thẻ con bên trong dùng Flex để dàn hàng ngang */}
            <div className="bg-white p-4 rounded-2xl flex items-center gap-4">
               <div className="w-16 h-16 bg-pink-100 rounded-xl flex-shrink-0" />
               <div>
                  <p className="font-bold text-sm">Dinh dưỡng 9 tháng 10 ngày</p>
                  <p className="text-xs text-gray-500">Kinh nghiệm ăn uống cho mẹ...</p>
               </div>
            </div>
            {/* Card tiếp theo... */}
         </div>
      </div>

      {/* KHỐI GÓC BÉ YÊU (XANH) */}
      <div className="bg-[#cfe2ff] p-6 rounded-[35px]">
         <h4 className="text-center font-bold mb-4 uppercase">Góc Bé Yêu</h4>
         <div className="space-y-4">
            <div className="bg-white p-4 rounded-2xl flex items-center gap-4">
               <div className="w-16 h-16 bg-blue-100 rounded-xl flex-shrink-0" />
               <div>
                  <p className="font-bold text-sm">Mẹo cho bé ngủ xuyên đêm</p>
                  <p className="text-xs text-gray-500">Phương pháp Easy thực tế...</p>
               </div>
            </div>
            {/* Card tiếp theo... */}
         </div>
      </div>

    </div>
  </div>
</section>

        </aside>
      </main>

      {/* REVIEWS SECTION - MOVED TO BOTTOM */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h3 className="text-xl font-bold text-center mb-8 uppercase tracking-widest text-slate-600">Đánh giá thực tế từ cộng đồng mẹ</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex gap-1 text-orange-400 mb-2">
                {[...Array(5)].map((_, s) => <Lucide.Star key={s} size={14} fill="currentColor" />)}
              </div>
              <p className="text-sm italic text-slate-600 mb-4">"Mình đã chuẩn bị giỏ đồ đi sinh theo checklist mùa hè của web, thực sự rất hữu ích và đầy đủ!"</p>
              <div className="flex items-center gap-3 border-t pt-4">
                <div className="w-8 h-8 bg-pink-100 rounded-full" />
                <div>
                  <p className="text-xs font-bold">Mẹ Gấu - Hà Nội</p>
                  <p className="text-[10px] text-slate-400">Đã kiểm chứng</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t py-10 mt-12 text-slate-500 text-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div className="space-y-2">
             <h2 className="font-bold text-pink-600">MOM & BABY ACTIVE</h2>
             <p className="max-w-xs">Cộng đồng chia sẻ kinh nghiệm làm mẹ và chăm sóc bé yêu hàng đầu Việt Nam.</p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-pink-500">Về chúng tôi</a>
            <a href="#" className="hover:text-pink-500">Chính sách bảo mật</a>
            <a href="#" className="hover:text-pink-500">Liên hệ</a>
          </div>
          <div className="text-xs italic text-slate-400 max-w-sm">
             *Mọi thông tin trên website chỉ mang tính chất tham khảo dựa trên kinh nghiệm cộng đồng. Vui lòng tham vấn ý kiến chuyên gia khi cần thiết.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App; 