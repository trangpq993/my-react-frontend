import React, { useState } from 'react';
// Import đích danh các icon để tránh lỗi "Element type is invalid"
import { 
  Search, 
  Calculator, 
  Baby, 
  Activity, 
  Scale, 
  Heart, 
  ChevronRight, 
  Star 
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('pregnancy');

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">
      {/* HEADER */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-pink-400 rounded-full flex items-center justify-center text-white font-bold shadow-sm">MB</div>
            <div className="flex flex-col leading-none">
              <h1 className="text-xl font-bold text-pink-600 uppercase tracking-tight">Mom & Baby</h1>
              <span className="text-[10px] font-bold text-slate-400 tracking-widest">ACTIVE</span>
            </div>
          </div>
          
          <nav className="hidden md:flex space-x-6 font-bold text-[13px]">
            <a href="#" className="hover:text-pink-500 transition">HÀNH TRÌNH MANG THAI</a>
            <a href="#" className="hover:text-pink-500 transition">NUÔI CON KHỎE MẠNH</a>
            <a href="#" className="hover:text-pink-500 relative transition">
              CÔNG CỤ TIỆN ÍCH
              <span className="absolute -top-3 -right-4 bg-orange-500 text-[9px] text-white px-1 rounded-sm">HOT</span>
            </a>
            <a href="#" className="hover:text-pink-500 transition">TRA CỨU CHỈ SỐ</a>
          </nav>

          <div className="relative">
            <input type="text" placeholder="Tìm kiếm kiến thức..." className="pl-10 pr-4 py-2 bg-slate-100 rounded-full text-sm w-64 focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all" />
            <Search className="absolute left-3 top-2.5 text-slate-400 w-4 h-4" />
          </div>
        </div>
      </header>

      <main>
        {/* HERO & SMART WIDGETS SECTION */}
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN */}
          <div className="lg:col-span-8 space-y-10">
            <section className="relative rounded-[40px] overflow-hidden bg-orange-50 h-[380px] flex items-center shadow-inner">
              <div className="absolute inset-0 z-0">
                <img src="https://images.unsplash.com/photo-1555252333-9f8e92e65ee9?auto=format&fit=crop&q=80&w=1000" alt="Hero" className="w-full h-full object-cover opacity-70" />
              </div>
              <div className="relative z-10 p-12 max-w-xl">
                <h2 className="text-4xl font-extrabold mb-4 leading-tight text-slate-800 uppercase">Đồng hành cùng mẹ trong hành trình thiêng liêng nhất</h2>
                <p className="text-slate-700 mb-8 font-medium text-lg">Kiến thức y khoa chính xác & Công cụ theo dõi sức khỏe hàng đầu cho mẹ bỉm.</p>
                <div className="flex gap-4">
                  <button className="bg-pink-500 text-white px-8 py-3 rounded-2xl font-bold hover:bg-pink-600 shadow-lg shadow-pink-200 transition-all">Tính Ngày Dự Sinh</button>
                  <button className="bg-blue-500 text-white px-8 py-3 rounded-2xl font-bold hover:bg-blue-600 shadow-lg shadow-blue-200 transition-all">Tính Lượng Sữa</button>
                </div>
              </div>
            </section>

            {/* SMART WIDGETS */}
            <section>
              <div className="flex flex-col items-center mb-8">
                <h3 className="font-bold text-slate-400 text-sm tracking-[0.2em] uppercase">Smart Widgets</h3>
                <div className="h-1 w-12 bg-pink-200 mt-2 rounded-full"></div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Tính Ngày Dự Sinh', icon: <Calculator />, color: 'bg-red-50 text-red-500' },
                  { label: 'Tính Lượng Sữa', icon: <Baby />, color: 'bg-blue-50 text-blue-500' },
                  { label: 'Thông Số Thai Nhi', icon: <Activity />, color: 'bg-orange-50 text-orange-500' },
                  { label: 'Thông Số Của Bé', icon: <Scale />, color: 'bg-green-50 text-green-500' },
                ].map((item, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl transition-all group flex flex-col items-center text-center">
                    <div className={`p-5 rounded-2xl mb-4 ${item.color}`}>{item.icon}</div>
                    <span className="font-bold text-[15px] text-slate-800 mb-4">{item.label}</span>
                    <button className="text-[11px] bg-pink-50 text-pink-600 px-5 py-2 rounded-full font-bold group-hover:bg-pink-500 group-hover:text-white transition-colors">Dùng Ngay</button>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN - TRACKING */}
          <aside className="lg:col-span-4">
            <div className="bg-white rounded-[40px] shadow-xl shadow-slate-100 overflow-hidden border border-slate-100">
              <div className="p-8">
                <h4 className="font-bold text-slate-400 text-[11px] text-center tracking-[0.1em] uppercase mb-6">Bé yêu của bạn đang ở giai đoạn nào?</h4>
                <div className="flex bg-slate-100 rounded-2xl p-1.5 mb-8">
                  <button onClick={() => setActiveTab('pregnancy')} className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${activeTab === 'pregnancy' ? 'bg-pink-500 text-white shadow-md' : 'text-slate-500'}`}>MẸ BẦU</button>
                  <button onClick={() => setActiveTab('baby')} className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${activeTab === 'baby' ? 'bg-blue-500 text-white shadow-md' : 'text-slate-500'}`}>BÉ SƠ SINH</button>
                </div>

                <div className="flex justify-between items-center mb-8 px-2">
                  {[10, 11, 12, 13, 14].map(num => (
                    <div key={num} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${num === 12 ? 'bg-pink-500 text-white ring-8 ring-pink-50' : 'bg-white text-slate-300 border border-slate-100'}`}>
                      {num}
                    </div>
                  ))}
                </div>

                <div className="bg-gradient-to-br from-pink-50 to-white rounded-3xl p-6 border border-pink-100">
                   <div className="flex items-center gap-2 mb-3">
                      <Heart className="text-pink-400 fill-pink-400" size={14} />
                      <p className="text-xs font-bold text-pink-500 uppercase">Thai nhi tuần 12</p>
                   </div>
                   <div className="space-y-2 mb-4">
                      <div className="flex justify-between bg-white/60 p-2 rounded-lg text-sm">
                        <span className="text-slate-500">Chiều dài</span>
                        <span className="font-bold text-slate-800">5.4 cm</span>
                      </div>
                      <div className="flex justify-between bg-white/60 p-2 rounded-lg text-sm">
                        <span className="text-slate-500">Cân nặng</span>
                        <span className="font-bold text-slate-800">~15g</span>
                      </div>
                   </div>
                   <div className="p-4 bg-white rounded-2xl border border-pink-100 shadow-sm text-[13px] text-slate-600 italic leading-relaxed">
                      "Giai đoạn vàng để đo độ mờ da gáy. Mẹ nhớ đặt lịch khám nhé!"
                   </div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* CẨM NANG NỔI BẬT - FULL WIDTH */}
        <section className="bg-slate-50 py-20 mt-10">
          <div className="max-w-7xl mx-auto px-4">
            <h3 className="text-3xl font-extrabold text-center text-slate-800 uppercase mb-12">Cẩm nang nổi bật</h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* GÓC MẸ BẦU */}
              <div className="bg-[#FFEFEF] p-10 rounded-[50px] shadow-sm">
                 <div className="flex justify-center mb-8">
                    <span className="bg-white px-8 py-2 rounded-full font-bold text-pink-500 shadow-sm uppercase text-xs tracking-widest">Góc Mẹ Bầu</span>
                 </div>
                 <div className="space-y-5">
                    {[
                      { title: "Dinh dưỡng 9 tháng 10 ngày", desc: "Kinh nghiệm ăn uống giúp mẹ khỏe, bé thông minh.", img: "https://images.unsplash.com/photo-1510154221590-ff63e90a136f?w=200" },
                      { title: "Chuẩn bị giỏ đồ đi sinh", desc: "Checklist đầy đủ từ quần áo đến giấy tờ cần thiết.", img: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=200" }
                    ].map((item, i) => (
                      <div key={i} className="bg-white p-5 rounded-[24px] flex items-center gap-5 hover:shadow-xl transition-all cursor-pointer group">
                         <div className="w-24 h-24 bg-pink-100 rounded-2xl overflow-hidden flex-shrink-0">
                            <img src={item.img} alt="thumb" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                         </div>
                         <div className="flex-1">
                            <h5 className="font-bold text-slate-800 mb-1 group-hover:text-pink-600">{item.title}</h5>
                            <p className="text-xs text-slate-500">{item.desc}</p>
                         </div>
                         <ChevronRight className="text-pink-200" />
                      </div>
                    ))}
                 </div>
              </div>

              {/* GÓC BÉ YÊU */}
              <div className="bg-[#EBF5FF] p-10 rounded-[50px] shadow-sm">
                 <div className="flex justify-center mb-8">
                    <span className="bg-white px-8 py-2 rounded-full font-bold text-blue-600 shadow-sm uppercase text-xs tracking-widest">Góc Bé Yêu</span>
                 </div>
                 <div className="space-y-5">
                    {[
                      { title: "Mẹo cho bé ngủ xuyên đêm", desc: "Phương pháp Easy thực tế giúp mẹ nhàn, con ngoan.", img: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=200" },
                      { title: "Thực đơn ăn dặm kiểu Nhật", desc: "Gợi ý các món ăn đầy đủ chất cho bé từ 6 tháng.", img: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=200" }
                    ].map((item, i) => (
                      <div key={i} className="bg-white p-5 rounded-[24px] flex items-center gap-5 hover:shadow-xl transition-all cursor-pointer group">
                         <div className="w-24 h-24 bg-blue-100 rounded-2xl overflow-hidden flex-shrink-0">
                            <img src={item.img} alt="thumb" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                         </div>
                         <div className="flex-1">
                            <h5 className="font-bold text-slate-800 mb-1 group-hover:text-blue-600">{item.title}</h5>
                            <p className="text-xs text-slate-500">{item.desc}</p>
                         </div>
                         <ChevronRight className="text-blue-200" />
                      </div>
                    ))}
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="max-w-7xl mx-auto px-4 py-20">
          <h3 className="text-2xl font-bold text-slate-700 uppercase tracking-widest text-center mb-12">Đánh giá từ cộng đồng mẹ</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white p-6 rounded-[30px] shadow-sm border border-slate-50">
                <div className="flex gap-1 text-orange-400 mb-4">
                  {[...Array(5)].map((_, s) => <Star key={s} size={14} fill="currentColor" />)}
                </div>
                <p className="text-[13px] italic text-slate-600 mb-6">"Mình đã chuẩn bị giỏ đồ đi sinh theo checklist mùa hè của web, thực sự rất hữu ích và đầy đủ!"</p>
                <div className="flex items-center gap-3 border-t pt-4">
                  <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-pink-500 font-bold text-xs">MG</div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">Mẹ Gấu - Hà Nội</p>
                    <p className="text-[10px] text-green-500 font-bold uppercase">Đã kiểm chứng</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
           <div className="flex justify-center items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center text-white font-bold">M</div>
              <h2 className="font-bold text-white tracking-tight">MOM & BABY ACTIVE</h2>
           </div>
           <p className="text-sm max-w-lg mx-auto mb-8">Cộng đồng chia sẻ kinh nghiệm làm mẹ hàng đầu Việt Nam.</p>
           <div className="text-[11px] italic text-slate-500 uppercase tracking-widest">
             © 2024 Mom & Baby Active - Vì sức khỏe mẹ và bé
           </div>
        </div>
      </footer>
    </div>
  );
};

export default App;