import React, { useState } from 'react';
import { Search, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IMAGES } from './constants/images';
import './footer.css';

const DueDateCalculator = () => {
  // State quản lý giao diện đóng/mở menu mobile
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // State quản lý công cụ tính ngày dự sinh
  const [calculationMethod, setCalculationMethod] = useState('lmp');
  const [inputDate, setInputDate] = useState('');
  const [cycleLength, setCycleLength] = useState(28);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // Hàm gọi API sang Backend
  const handleCalculate = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    // 🌟 KIỂM TRA ĐƯỜNG DẪN: Phải đầy đủ tiền tố /api/calculate-due-date chứ không được ghi mỗi http://localhost:5000/
    const response = await fetch('http://localhost:8080/api/calculate-due-date', {
      method: 'POST', // 🌟 KIỂM TRA METHOD: Phải là POST (Chữ viết hoa)
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        calculationMethod,
        inputDate,
        cycleLength
      }),
    });

    const data = await response.json();
    if (response.ok) {
      setResult(data);
    } else {
      alert(data.error || 'Đã xảy ra lỗi!');
    }
  } catch (error) {
    console.error("Lỗi kết nối API:", error);
    alert('Không thể kết nối đến server backend!');
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      
      {/* HELLO BAR */}
      <div className="w-full bg-[#b7dfe2] text-center text-sm py-3 px-4 relative top-0 z-50">
        <a href="#" className="hover:underline">Free Shipping on US Orders $99+</a>
      </div>

      {/* NAVBAR */}
      <nav className="relative top-0 w-full bg-white z-40">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex justify-between items-center h-20">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-2">
              <Menu size={24} />
            </button>
            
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

      {/* MENU MOBILE */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white w-full px-6 py-4 border-b border-gray-100 flex flex-col gap-4 text-xs uppercase tracking-widest font-medium">
          <Link to="/" className="py-2">Home</Link>
          <Link to="/home2" className="py-2">Hành trình làm mẹ</Link>
          <Link to="/home3" className="py-2">Chăm sóc bé yêu</Link>
          <Link to="/blog" className="py-2 text-[#7fb3b3]">Công cụ tiện ích</Link>
          <Link to="/contact" className="py-2 text-pink-400 font-bold">Liên hệ</Link>
        </div>
      )}

      {/* NỘI DUNG CHÍNH (CÔNG CỤ TÍNH NGÀY DỰ SINH) */}
      <main className="bg-slate-50 py-16 px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100">
          
          <div className="bg-[#e08272] py-8 text-center text-white">
            <h2 className="text-3xl font-extrabold uppercase tracking-wide">Công Cụ Tính Ngày Dự Sinh</h2>
            <p className="mt-2 text-sm opacity-90">Hãy cùng Mama Love dự đoán ngày thiên thần nhỏ chào đời</p>
          </div>

          <div className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* KHỐI NHẬP THÔNG TIN (BÊN TRÁI) */}
            <div>
              <form onSubmit={handleCalculate} className="space-y-6">
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Tính theo phương pháp:</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setCalculationMethod('lmp')}
                      className={`py-3 text-xs font-bold rounded-xl border transition-all ${
                        calculationMethod === 'lmp'
                          ? 'bg-teal-500 border-teal-500 text-white shadow-sm'
                          : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      KỲ KINH CUỐI
                    </button>
                    <button
                      type="button"
                      onClick={() => setCalculationMethod('conception')}
                      className={`py-3 text-xs font-bold rounded-xl border transition-all ${
                        calculationMethod === 'conception'
                          ? 'bg-teal-500 border-teal-500 text-white shadow-sm'
                          : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      NGÀY THỤ THAI / IVF
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    {calculationMethod === 'lmp' 
                      ? 'Ngày đầu tiên của kỳ kinh cuối:' 
                      : 'Ngày thụ thai hoặc chuyển phôi:'}
                  </label>
                  <input
                    type="date"
                    required
                    value={inputDate}
                    onChange={(e) => setInputDate(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-400 focus:border-transparent outline-none text-gray-700"
                  />
                </div>

                {calculationMethod === 'lmp' && (
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Độ dài chu kỳ kinh trung bình: <span className="text-teal-600 font-extrabold">{cycleLength} ngày</span>
                    </label>
                    <input
                      type="range"
                      min="22"
                      max="45"
                      value={cycleLength}
                      onChange={(e) => setCycleLength(Number(e.target.value))}
                      className="w-full accent-teal-500 cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>22 ngày</span>
                      <span>28 ngày (Chuẩn)</span>
                      <span>45 ngày</span>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-[#e08272] hover:bg-[#d07161] text-white font-bold rounded-full shadow transition-all tracking-wider uppercase text-sm disabled:opacity-50"
                >
                  {loading ? 'Đang tính toán...' : 'Xem Kết Quả Dự Sinh'}
                </button>
              </form>
            </div>

            {/* KHỐI HIỂN THỊ KẾT QUẢ (BÊN PHẢI) */}
            <div className="flex flex-col justify-center items-center bg-slate-50 rounded-2xl p-6 border border-dashed border-gray-200 min-h-[350px]">
              {!result ? (
                <div className="text-center space-y-3">
                  <span className="text-5xl animate-bounce">👶</span>
                  <p className="text-gray-400 text-sm font-medium">
                    Vui lòng điền thông tin bên trái để tính ngày dự sinh của bé yêu nhé!
                  </p>
                </div>
              ) : (
                <div className="w-full space-y-6 text-center">
                  <div>
                    <h3 className="text-gray-500 font-bold text-xs uppercase tracking-widest">Ngày dự sinh dự kiến</h3>
                    <p className="text-3xl font-extrabold text-[#e08272] mt-2">{result.dueDate}</p>
                  </div>

                  <div className="w-full border-t border-gray-200/60 my-2"></div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                      <h4 className="text-xs font-bold text-gray-400 uppercase">Tuổi thai hiện tại</h4>
                      <p className="text-lg font-extrabold text-teal-600 mt-1">
                        {result.weeks} tuần {result.days} ngày
                      </p>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                      <h4 className="text-xs font-bold text-gray-400 uppercase">Tam cá nguyệt</h4>
                      <p className="text-lg font-extrabold text-teal-600 mt-1">
                        Giai đoạn {result.trimester}
                      </p>
                    </div>
                  </div>

                  <div className="bg-teal-50 p-4 rounded-xl border border-teal-100/50">
                    <p className="text-xs text-gray-500 font-medium">Bé yêu của bạn hiện tại đang bằng cỡ một:</p>
                    <p className="text-xl font-black text-teal-700 mt-1">🍋 {result.babySize}</p>
                  </div>

                  <p className="text-[11px] text-gray-400 italic leading-relaxed">
                    * Lưu ý: Kết quả này được tính toán dựa trên hệ thống API phân tích của Mama Love. Mẹ nên đi khám bác sĩ để có chẩn đoán chính xác nhất.
                  </p>
                </div>
              )}
            </div>

          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="ml-footer-bg pt-16 pb-10">
        <div className="ml-footer-container ml-footer-padding">
          
          <div className="ml-copyright">
            <img
              src={IMAGES.LOGO}
              className="h-20 w-auto mb-6"
              alt="Logo"
            />
            <p className="mb-4 text-base">
              All content copyright 2026, Mama Love. Mama Love, the phrase
              ‘everyday a little something’, Homekeeping Society and Homekeeping
              Planner are legally registered trademarks.
            </p>
            
            <p className="ml-credit mb-6 text-sm">
              <a href="#">Branding By Spruce Rd.</a> 
              <a href="#">Website By The Curio Co.</a>
            </p>
            
            <div className="ml-social text-xl">
              <span className="cursor-pointer hover:text-white">M</span> 
              <span className="cursor-pointer hover:text-white">A</span> 
              <span className="cursor-pointer hover:text-white">M</span> 
              <span className="cursor-pointer hover:text-white">A</span>
              <span className="cursor-pointer hover:text-white">L</span> 
              <span className="cursor-pointer hover:text-white">O</span> 
              <span className="cursor-pointer hover:text-white">V</span> 
              <span className="cursor-pointer hover:text-white">E</span>
            </div>
          </div>

          <div className="ml-foot-links">
            <span className="ml-small-caps !text-lg font-bold">HELPFUL LINKS</span>
            <ul className="ml-footer-nav text-base">
              <li><a href="#" className="!text-base leading-none">About Mama Love</a></li>
              <li><a href="#" className="!text-base leading-none">Join the Free Community</a></li>
              <li><a href="#" className="!text-base leading-none">Manage My Account</a></li>
              <li><a href="#" className="!text-base leading-none">Get In Touch</a></li>
              <li><a href="#" className="!text-base leading-none">Terms & Privacy Policy</a></li>
              <li><a href="#" className="!text-base leading-none">Accessibility Statement</a></li>
              <li><a href="#" className="!text-base leading-none">Return Policy</a></li>
            </ul>
          </div>

          <div className="ml-hks-cta ml-light-bg">
            <img 
              src="https://cleanmama.com/wp-content/themes/cleanmama-new/images/stars-gray.svg" 
              alt="stars" 
              className="ml-stars-icon w-8 h-8"
            />
            <h4 className="text-2xl font-bold">Join Homekeeping Society</h4>
            <p className="!text-base">Your secret to finally getting your home in order — once and for all!</p>
            <a href="#" className="ml-button-sm text-sm px-6 py-3 block text-center">BECOME A MEMBER</a>
          </div>
        </div>

        <div className="border-t border-black/5 mt-10 pt-8 text-center text-xs uppercase tracking-widest text-gray-500">
          © 2026 MAMA LOVE • EVERYDAY A LITTLE SOMETHING®
        </div>
      </footer>

    </div>
  );
};

export default DueDateCalculator;