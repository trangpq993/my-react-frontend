import React, { useState } from 'react';
import { Menu, X, Search,ChevronRight } from 'lucide-react';
import { Link } from "react-router-dom";
import { IMAGES } from './constants/images';
import './footer.css';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      
      {/* ✅ HELLO BAR */}
      <div className="w-full bg-[#b7dfe2] text-center text-sm py-3 px-4 relative top-0 z-50">
        <a href="#" className="hover:underline">Free Shipping on US Orders $99+</a>
      </div>

      {/* ✅ NAV - Trắng tinh và không có border dưới để liền mạch */}
      <nav className="relative top-0 w-full bg-white z-40">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex justify-between items-center h-20">
            <button className="lg:hidden p-2"><Menu size={24} /></button>
            
            <div className="text-left cursor-pointer">
              <h1 className="text-2xl md:text-3xl font-serif tracking-[0.2em] text-[#7fb3b3] uppercase leading-none">
                Mama Love
              </h1>
              <span className="text-[10px] uppercase tracking-[0.3em] text-gray-400">From Mom with Love</span>
            </div>           

            <div className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-widest font-medium">
              <Link to="/" className="hover:text-[#7fb3b3] transition">Home</Link>
              <Link to="/home2" className="hover:text-[#7fb3b3] transition">Hành trình làm mẹ</Link>
              <Link to="/home3" className="hover:text-[#7fb3b3] transition">Chăm sóc bé yêu</Link>
              <Link to="/blog" className="hover:text-[#7fb3b3] transition text-[#7fb3b3]">Công cụ tiện ích</Link>
              {/* Nút Liên hệ có viền bo tròn */}
              <Link to="/contact" className="hover:bg-pink-50 transition border border-pink-200 rounded-full px-5 py-2 text-pink-400 font-bold">
                Liên hệ
              </Link>
              <button className="p-2 hover:bg-gray-100 rounded-full ml-4">
                <Search size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ✅ HERO SECTION - Đã chuyển sang nền TRẮNG toàn phần */}
     
      <header className="pt-0 bg-white"> 
        <section className="w-full bg-white overflow-hidden z-10 relative">
          <div className="max-w-[1800px] mx-auto w-full px-4 sm:px-6 lg:px-12 relative">
            
            {/* 🟢 KHỐI BANNER: Tăng chiều cao lên khoảng 600px - 650px để không bị ngắn */}
            <div className="w-full min-h-[500px] md:min-h-[600px] lg:min-h-[650px] relative bg-[#f8fafa] flex items-center">
              
              {/* 2. PHẦN ẢNH - Đảm bảo fill hết banner và căn chỉnh lại vị trí */}
              <div className="absolute inset-0 z-0">
                <div 
                  className="absolute inset-0 z-0" 
                  style={{ 
                    backgroundImage: `url(${IMAGES.BANNER_HOME})`,
                    backgroundSize: 'cover',      /* ✅ Đảm bảo ảnh luôn lấp đầy toàn bộ diện tích banner */
                    backgroundPosition: 'center', /* ✅ Căn giữa ảnh để không bị lệch hẳn sang phải */
                    backgroundRepeat: 'no-repeat'
                  }}
                />
                
                {/* ✅ GRADIENT PHỦ: Làm mờ phần bên trái để chữ nổi bật trên nền ảnh đã fill */}
                <div className="absolute inset-y-0 left-0 z-10 bg-gradient-to-r from-[#f8fafa] via-[#f8fafa]/100 lg:via-[#f8fafa]/90 to-transparent w-full md:w-2/3 lg:w-3/3 md:block hidden" />
                
                {/* Lớp phủ mờ cho Mobile */}
                <div className="absolute inset-0 z-10 bg-[#f8fafa]/60 md:hidden" />
              </div>

              {/* 1. CONTAINER NỘI DUNG - Chữ dàn trên một dòng */}
              <div className="flex-1 relative z-20 py-12 md:py-20 px-8 md:px-16 w-full md:max-w-5xl lg:max-w-7xl">
                <div className="space-y-6">
                  <h1 className="text-[19px] md:text-[28px] lg:text-[35px] font-bold text-[#444444] leading-tight font-sans tracking-tight whitespace-normal md:whitespace-nowrap">
                    ĐỒNG HÀNH CÙNG MẸ
                    <br/>
                    TRONG HÀNH TRÌNH THIÊNG LIÊNG NHẤT
                  </h1>
                  <p className="text-lg md:text-2xl text-[#757575] leading-relaxed max-w-2xl">
                    Kiến thức thai kỳ và chăm con
                    <br/>
                    cùng công cụ hữu ích và sự đồng hành tinh tế
                    <br/>
                    giúp hành trình làm mẹ trở nên nhẹ nhàng và an tâm hơn
                  </p>
                  <div className="pt-4">
                    <a 
                      href="#" 
                      className="inline-block bg-[#badfe2] hover:bg-[#a5d1d4] text-[#444444] font-bold py-5 px-14 transition-all tracking-[0.1em] text-xl shadow-md"
                    >
                      Sự phát triển thai nhi theo tuần
                    </a>
                  </div>
                  <div className="pt-4">
                    <a 
                      href="#" 
                      className="inline-block bg-[#badfe2] hover:bg-[#a5d1d4] text-[#444444] font-bold py-5 px-14 transition-all tracking-[0.1em] text-xl shadow-md"
                    >
                      Các mốc khám thai quan trọng
                    </a>
                  </div>
                </div>
              </div>

              {/* Badge vòng tròn - Vị trí góc phải */}
              <Link to="/blog" className="absolute bottom-0 right-0 z-30 sale-circle aqua-bg">
  <div className="w-[260px] h-[280px] md:w-[280px] md:h-[260px] bg-[#bce4e4] rounded-t-full flex flex-col items-center justify-center text-center px-6 shadow-lg hover:bg-[#66adab]">
    <h3 className="text-[#4a4a4a] font-bold text-xl md:text-2xl lg:text-2xl leading-tight mb-2 font-sans uppercase tracking-wide">
      <br/>List đồ đi sinh <br/> Mùa hè 2026
    </h3>
    <p className="text-[#4a4a4a] text-sm md:text-base tracking-wide">Đầy đủ và chi tiết!</p>
  </div>
</Link>
            </div>
          </div>
        </section>
      </header>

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
  {/* FOOTER */}
  <footer className="ml-footer-bg pt-16 pb-10">
    <div className="ml-footer-container ml-footer-padding">
      {/* Cột 1: Copyright & Logo */}
      <div className="ml-copyright">
        <img
          src={IMAGES.LOGO}
          className="h-16 w-auto mb-6" 
          alt="Logo"
        />
        <p className="mb-4">
          All content copyright 2026, Mama Love. Mama Love, the phrase
          ‘everyday a little something’, Homekeeping Society and Homekeeping
          Planner are legally registered trademarks.
        </p>
        <p className="ml-credit mb-6">
          <a href="#">Branding By Spruce Rd.</a> 
          <a href="#">Website By The Curio Co.</a>
        </p>
        <div className="ml-social">
          <span className="cursor-pointer hover:text-white">P</span> 
          <span className="cursor-pointer hover:text-white">I</span> 
          <span className="cursor-pointer hover:text-white">F</span> 
          <span className="cursor-pointer hover:text-white">R</span>
        </div>
      </div>

      {/* Cột 2: Helpful Links */}
      <div className="ml-foot-links">
        <span className="ml-small-caps">HELPFUL LINKS</span>
        <ul className="ml-footer-nav">
          <li><a href="#">About Mama Love</a></li>
          <li><a href="#">Join the Free Community</a></li>
          <li><a href="#">Manage My Account</a></li>
          <li><a href="#">Get In Touch</a></li>
          <li><a href="#">Terms & Privacy Policy</a></li>
          <li><a href="#">Accessibility Statement</a></li>
          <li><a href="#">Return Policy</a></li>
        </ul>
      </div>

      {/* Cột 3: CTA Box */}
      <div className="ml-hks-cta ml-light-bg">
        <img 
          src="https://cleanmama.com/wp-content/themes/cleanmama-new/images/stars-gray.svg" 
          alt="stars" 
          className="ml-stars-icon"
        />
        <h4>Join Homekeeping Society</h4>
        <p>Your secret to finally getting your home in order — once and for all!</p>
        <a href="#" className="ml-button-sm">BECOME A MEMBER</a>
      </div>
    </div>

    {/* Bản quyền phía dưới cùng */}
    <div className="border-t border-black/5 mt-10 pt-8 text-center text-[10px] uppercase tracking-widest text-gray-500">
      © 2026 MAMA LOVE • EVERYDAY A LITTLE SOMETHING®
    </div>
  </footer>
</div>

  );
};

export default App;