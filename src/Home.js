import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Menu,
  Calculator, 
  Baby, 
  Activity, 
  Scale, 
  ChevronRight, 
} from 'lucide-react';
import { Link } from "react-router-dom";
import { IMAGES } from './constants/images';
import './footer.css';
import productData from './products.json'; 


const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // 1. KHAI BÁO STATE VÀ HÀM Ở ĐÂY (TRÊN ĐẦU COMPONENT CHA)
  const [visibleCount, setVisibleCount] = useState(20); 

  const handleShowMore = () => {
    setVisibleCount(50); 
  };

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
            
            {/* 🟢 KHỐI BANNER */}
            <div className="w-full flex flex-col md:relative md:block bg-white md:bg-[#f8fafa] min-h-0 md:min-h-[600px] lg:min-h-[650px] overflow-hidden">
              
              {/* 2. PHẦN ẢNH - Hiện trên cùng ở Mobile */}
              <div className="relative w-full h-[300px] md:h-full md:absolute md:inset-0 z-0">
                <img 
                  src={IMAGES.BANNER_HOME} 
                  alt="Banner"
                  className="w-full h-full object-cover object-center"
                />
                {/* Gradient Desktop */}
                <div className="hidden md:block absolute inset-y-0 left-0 z-10 bg-gradient-to-r from-[#f8fafa] via-[#f8fafa]/90 to-transparent w-2/3" />
                
                {/* BADGE CHỈ HIỆN TUYỆT ĐỐI TRÊN DESKTOP */}
                <Link to="/blog" className="hidden md:flex absolute bottom-0 right-0 z-30 w-[280px] h-[260px] bg-[#bce4e4] rounded-t-full flex-col items-center justify-center text-center px-6 shadow-lg hover:bg-[#66adab] transition-colors">
                  <h3 className="text-[#4a4a4a] font-bold text-2xl leading-tight mb-2 font-sans uppercase tracking-wide">
                    List đồ đi sinh <br/> mùa hè 2026 <br/>
                  </h3>
                  <p className="text-[#4a4a4a] text-base tracking-wide"><br/>Đầy đủ và chi tiết!</p>
                </Link>
              </div>

              {/* 1. CONTAINER NỘI DUNG CHỮ - Luôn nằm dưới ảnh trên Mobile */}
              <div className="relative z-20 flex flex-col items-center text-center md:items-start md:text-left py-10 px-6 md:py-40 md:px-16 md:max-w-5xl lg:max-w-7xl">
                <div className="space-y-6 w-full">
                  <h1 className="text-[22px] md:text-[28px] lg:text-[35px] font-bold text-[#444444] leading-tight uppercase">
                    <span className="block">ĐỒNG HÀNH CÙNG MẸ</span>
                    <span className="block">TRONG HÀNH TRÌNH THIÊNG LIÊNG NHẤT</span>
                  </h1>
                  
                  <p className="text-base md:text-2xl text-[#757575] leading-relaxed max-w-2xl">
                    Kiến thức thai kỳ và chăm con
                    <br/>
                    cùng công cụ hữu ích và sự đồng hành tinh tế 
                    <br className="hidden md:inline" />{" "}
                    giúp hành trình làm mẹ trở nên nhẹ nhàng và an tâm hơn
                  </p>

                  {/* Các nút bấm */}
                  <div className="flex flex-col gap-4 items-center md:items-start pt-4 w-full md:w-auto">
                    <a href="#" className="w-full md:w-auto text-center bg-[#badfe2] hover:bg-[#a5d1d4] text-[#444444] font-bold py-4 px-8 transition-all tracking-[0.1em] text-lg shadow-md">
                      Sự phát triển thai nhi theo tuần
                    </a>
                    <a href="#" className="w-full md:w-auto text-center bg-[#badfe2] hover:bg-[#a5d1d4] text-[#444444] font-bold py-4 px-8 transition-all tracking-[0.1em] text-lg shadow-md">
                      Các mốc khám thai quan trọng
                    </a>
                  </div>
                </div>
              </div>

              {/* BADGE HIỆN DẠNG KHỐI TRÊN MOBILE (KHÔNG ĐỀ LÊN CHỮ) */}
              <Link to="/blog" className="md:hidden w-full bg-[#bce4e4] py-12 px-6 flex flex-col items-center text-center">
                <h3 className="text-[#4a4a4a] font-bold text-xl uppercase tracking-wide">
                  List đồ đi sinh <br/> mùa hè 2026
                </h3>
                <p className="text-[#4a4a4a] text-sm mt-2"><br/>Đầy đủ và chi tiết!</p>
                {/* <div className="mt-6 border-2 border-[#4a4a4a] px-8 py-2 font-bold uppercase text-xs">Shop Now</div> */}
              </Link>
            </div>
          </div>
        </section>
      </header>

      {/* ✅ SMART WIDGETS SECTION - Đồng bộ màu nền #f8fafa */}
        <section className="py-10 bg-[#f8fafa] mt-10">
          <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-12">
            
            {/* Tiêu đề phần */}
            <div className="flex flex-col items-center mb-12">
              <h3 className="text-2xl md:text-3xl font-bold text-[#444444] uppercase tracking-widest text-center">
                SMART WIDGETS - CÔNG CỤ TIỆN ÍCH CHO MẸ VÀ BÉ
              </h3>
              <div className="h-1 w-12 bg-[#badfe2] mt-2 rounded-full"></div>
            </div>

            {/* Lưới Grid: Hiển thị đẹp trên cả Mobile và Desktop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { 
                  label: 'Tính Ngày Dự Sinh', 
                  desc: 'Công cụ thông minh giúp mẹ dự đoán ngày chào đời của bé.',
                  icon: IMAGES.ICON_TINH_NGAY_DU_SINH, 
                  btnColor: 'bg-[#d67b78]',// Màu đỏ nhạt theo ảnh mẫu
                  path: '/tinh-ngay-du-sinh' 
                },
                { 
                  label: 'Tính Lượng Sữa', 
                  desc: 'Tính toán lượng sữa phù hợp theo cân nặng và độ tuổi của bé.',
                  icon: IMAGES.ICON_TINH_LUONG_SUA, 
                  btnColor: 'bg-[#89acc1]', // Màu xanh dương nhạt
                  path: '/tinh-luong-sua'
                },
                { 
                  label: 'Thông Số Thai Nhi', 
                  desc: 'Theo dõi sự phát triển chiều dài và cân nặng của thai nhi.',
                  icon: IMAGES.ICON_THONGSO_THAI_NHI, 
                  btnColor: 'bg-[#d18b7c]',  // Màu cam đất nhạt
                  path: '/thong-so-thai-nhi'
                },
                { 
                  label: 'Thông Số Của Bé', 
                  desc: 'Kiểm tra các chỉ số phát triển chuẩn của bé yêu.',
                  icon: IMAGES.ICON_THONGSO_CUA_BE, 
                  btnColor: 'bg-[#98b0c8]', // Màu xanh xám
                  path: '/thong-so-cua-be'
                },
              ].map((item, idx) => (
                <div 
                  key={idx} 
                  className="bg-white p-8 rounded-[35px] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center border border-white"
                >
                  {/* Ảnh Icon từ IMAGES */}
                  <div className="w-32 h-32 mb-4 flex items-center justify-center">
                    <img 
                      src={item.icon} 
                      alt={item.label} 
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  
                  {/* Tên Widget */}
                  <h4 className="font-bold uppercase text-xl text-slate-800 mb-2">
                    {item.label}
                  </h4>

                  {/* Text giải thích dưới tên */}
                  <p className="text-gray-500 text-base leading-relaxed mb-6 min-h-[40px]">
                    {item.desc}
                  </p>
                  
                  {/* Nút bấm bo tròn theo ảnh mẫu */}
                  <Link 
                    to={item.path} 
                    className={`${item.btnColor} text-white px-10 py-2.5 rounded-full font-bold text-sm hover:opacity-90 transition-opacity shadow-md text-center block`}
                  >
                    Dùng Ngay
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ✅ SECTION: CÁC GÓI COMBO ĐI SINH 2026 */}
<section className="py-12 bg-[#e3f1f2] mt-10"> {/* Nền xanh nhạt */}
  <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-12">
    
    {/* Tiêu đề chính của Section */}
    <div className="flex flex-col items-center mb-12">
      <h3 className="text-2xl md:text-3xl font-bold text-[#444444] uppercase tracking-widest text-center">
        Các gói Combo đi sinh 2026
      </h3>
      <div className="h-1 w-20 bg-[#badfe2] mt-4 rounded-full"></div>
    </div>

    {/* Grid hiển thị: 1 cột trên mobile, 2 cột trên tablet, 4 cột trên desktop */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {[
        {
          title: "COMBO TIẾT KIỆM",
          text: "Gói cơ bản với các vật dụng thiết yếu nhất cho mẹ và bé.",
          img: IMAGES.COMBO_TIET_KIEM, // Thay bằng đường dẫn ảnh thực tế của bạn
          btnColor: "bg-[#d67b78]"
        },
        {
          title: "COMBO CƠ BẢN",
          text: "Gói nâng cao với nhiều vật dụng thiết yếu hơn, đầy đủ hơn.",
          img: IMAGES.COMBO_CO_BAN,
          btnColor: "bg-[#89acc1]"
        },
        {
          title: "COMBO NÂNG CAO",
          text: "Gói cao cấp với các sản phẩm organic và chất liệu chọn lọc.",
          img: IMAGES.COMBO_NANG_CAO,
          btnColor: "bg-[#d18b7c]"
        },
        {
          title: "COMBO CAO CẤP",
          text: "Gói toàn diện chăm sóc sức khỏe và sự tiện nghi cho cả mẹ và bé.",
          img: IMAGES.COMBO_CAO_CAP,
          btnColor: "bg-[#98b0c8]"
        }
      ].map((combo, idx) => (
        <div 
          key={idx} 
          className="bg-white rounded-[30px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
        >
          {/* Phần Ảnh phía trên */}
          <div className="relative h-[250px] overflow-hidden">
            <img 
              src={combo.img} 
              alt={combo.title} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>

          {/* Phần Nội dung phía dưới */}
          <div className="p-8 flex flex-col items-center text-center flex-grow">
            <h4 className="text-xl font-bold text-[#005571] mb-3 tracking-wide uppercase">
              {combo.title}
            </h4>
            
            <p className="text-gray-600 text-[18px] leading-relaxed mb-8 line-clamp-2">
              {combo.text}
            </p>

            {/* Nút Xem chi tiết - Bo tròn và đổi màu khi hover */}
            <button className={`${combo.btnColor} text-white px-10 py-3 rounded-full font-bold text-sm tracking-widest uppercase hover:brightness-90 transition-all shadow-md mt-auto`}>
              Xem chi tiết
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
    
      {/* CẨM NANG NỔI BẬT - FULL WIDTH */}
        {/* <section className="bg-slate-50 py-12 mt-10"> 
          <div className="max-w-7xl mx-auto px-4">
            <h3 className="text-3xl font-extrabold text-center text-slate-800 uppercase mb-12">Cẩm nang nổi bật</h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10"> */}
              {/* GÓC MẸ BẦU */}
              {/* <div className="bg-[#FFEFEF] p-10 rounded-[50px] shadow-sm">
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
              </div> */}

              {/* GÓC BÉ YÊU */}
              {/* <div className="bg-[#EBF5FF] p-10 rounded-[50px] shadow-sm">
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
        </section>  */}
      
{/* DANH SÁCH SẢN PHẨM */}
<section className="bg-slate-50 py-12 mt-10">
  <div className="max-w-[1800px]  mx-auto px-4 sm:px-6 lg:px-12">
    <h3 className="text-3xl font-extrabold text-center text-slate-800 uppercase mb-12">
      Sản Phẩm Khuyến Nghị Cho Mẹ Và Bé
    </h3>
    
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
      {/* Sửa map để lấy thêm biến 'index' phục vụ việc làm màu nút so le */}
      {productData && productData.slice(0, visibleCount).map((product, index) => (
        <a 
          href={product.link} 
          key={product.id}
          target="_blank" 
          rel="noopener noreferrer"
          title={product.name} /* CHỈNH SỬA: Di chuột vào ô sản phẩm sẽ hiển thị đầy đủ tên gốc */
          
          /* CHỈNH SỬA Ô SẢN PHẨM: 
             - Để mở rộng ô: Đổi 'p-4' thành 'p-6' (tăng khoảng cách đệm bên trong ô).
             - Để bo góc tròn hơn: Đổi 'rounded-lg' thành 'rounded-2xl' (hoặc rounded-3xl nếu muốn tròn nữa). */
          className="product-card block border border-gray-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition bg-white"
        >
          {/* KHỐI ẢNH SẢN PHẨM:
             - Để mở rộng không gian ảnh: Đổi 'h-44' thành 'h-52' (hoặc h-56, h-60 tùy bạn muốn ảnh cao bao nhiêu).
             - Bo góc khối ảnh: Thay 'rounded-md' thành 'rounded-xl' để đồng bộ góc tròn bên ngoài. */}
          <div className="bg-gray-50 h-52 rounded-xl mb-3 flex items-center justify-center overflow-hidden">
            <img 
              src={product.image} 
              alt={product.name} 
              className="object-cover h-full w-full hover:scale-105 transition duration-300" 
            />
          </div>

          {/* TÊN SẢN PHẨM:
             - Để hiển thị 3 dòng: Đổi 'line-clamp-2' thành 'line-clamp-3'.
             - Cập nhật chiều cao tối thiểu 'min-h-[60px]' (3 dòng) để các ô luôn bằng nhau, không bị lệch hàng kể cả khi tên ngắn. */}
          <h3 className="text-base font-semibold text-gray-800 line-clamp-3 min-h-[60px] leading-tight">
            {product.name}
          </h3>

          {/* ĐỊA CHỈ SHOP: Bạn có thể đổi font chữ lớn hơn bằng cách thay 'text-xs' thành 'text-sm' */}
          <p className="text-xs text-gray-400 mt-2 flex items-center">
            <span className="mr-1">📍</span> {product.shop_address}
          </p>

          {/* GIÁ SẢN PHẨM: Tăng cỡ chữ từ 'text-base' lên 'text-lg' để nhìn rõ ràng, rộng rãi hơn */}
          <p className="text-red-500 font-bold text-lg mt-2">{product.price}</p>
          
          {/* NÚT HÀNH ĐỘNG (THÊM VÀO GIỎ):
             - Xử lý so le màu bằng toán tử điều kiện: index % 2 === 0
             - Nếu là số chẵn: Dùng màu xanh Teal ('bg-teal-500 hover:bg-teal-600')
             - Nếu là số lẻ: Dùng màu cam hồng ('bg-[#e08272] hover:bg-[#d07161]') đồng bộ với nút Xem thêm.
             - Bo góc nút tròn hơn: Đổi từ 'rounded-full' thành dạng vuông bo góc nhẹ nếu thích, nhưng 'rounded-full' hiện tại là tròn nhất rồi. */}
          <span className={`block text-center uppercase w-full mt-4 py-2 rounded-full font-bold text-base text-white transition ${
            index % 2 === 0 
              ? 'bg-teal-500 hover:bg-teal-600' 
              : 'bg-[#e08272] hover:bg-[#d07161]'
          }`}>
            Xem chi tiết
          </span>
        </a>
      ))}
    </div>

    {/* NÚT XEM THÊM */}
    {visibleCount < 50 && (
      <div className="flex justify-center mt-20">
        <br/>
        <button 
          onClick={handleShowMore}
          className="px-8 py-3 bg-[#e08272] hover:bg-[#d07161] text-white uppercase font-bold tex-base rounded-full shadow transition-all duration-200"
        >
          Xem thêm sản phẩm
        </button>
      </div>
    )}

  </div>
</section>


  {/* FOOTER */}
<footer className="ml-footer-bg pt-16 pb-10">
  <div className="ml-footer-container ml-footer-padding">
    
    {/* Cột 1: Copyright & Logo */}
    <div className="ml-copyright">
      
      {/* 1. PHÓNG TO LOGO CHÍNH:
         - Bạn hãy sửa thuộc tính 'h-16' (chiều cao hiện tại khoảng 64px).
         - Muốn to hơn, bạn có thể tăng lên: 'h-20' (80px), 'h-24' (96px), hoặc 'h-32' (128px). */}
      <img
        src={IMAGES.LOGO}
        className="h-20 w-auto mb-6" /* SỬA TẠI ĐÂY (Ví dụ tăng lên h-20) */
        alt="Logo"
      />
      
      {/* 2. PHÓNG TO TEXT ĐOẠN VĂN BẢN (Bản quyền):
         - Mặc định thẻ p chưa có size chữ nên nó sẽ nhận size mặc định (16px).
         - Muốn to hơn nữa, bạn có thể thêm vào các class: 'text-lg' (18px) hoặc 'text-xl' (20px). */}
      <p className="mb-4 text-base"> {/* SỬA TẠI ĐÂY (Ví dụ thêm text-base hoặc text-lg) */}
        All content copyright 2026, Mama Love. Mama Love, the phrase
        ‘everyday a little something’, Homekeeping Society and Homekeeping
        Planner are legally registered trademarks.
      </p>
      
      <p className="ml-credit mb-6 text-sm"> {/* SỬA TẠI ĐÂY: Có thể thêm text-sm hoặc text-base để tăng kích thước link credit */}
        <a href="#">Branding By Spruce Rd.</a> 
        <a href="#">Website By The Curio Co.</a>
      </p>
      
      {/* 3. PHÓNG TO CÁC ICON MẠNG XÃ HỘI (P, I, F, R):
         - Hiện tại các chữ cái này đang dùng font mặc định.
         - Bạn có thể thêm 'text-xl' hoặc 'text-2xl' vào class cha để tất cả các chữ cái bên trong đều to lên. */}
      <div className="ml-social text-xl"> {/* SỬA TẠI ĐÂY (Ví dụ thêm text-xl) */}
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

    {/* Cột 2: Helpful Links */}
    <div className="ml-foot-links">
      {/* 4. PHÓNG TO TIÊU ĐỀ "HELPFUL LINKS":
         - Có thể thêm 'text-base', 'text-lg' hoặc 'text-xl' để tiêu đề cột to lên rõ ràng. */}
      <span className="ml-small-caps !text-lg font-bold">HELPFUL LINKS</span> {/* SỬA TẠI ĐÂY */}
      
      {/* 5. PHÓNG TO CÁC ĐƯỜNG LINK TRONG MENU:
         - Bạn có thể thêm 'text-base' hoặc 'text-md' vào class 'ml-footer-nav' hoặc chỉnh trong file CSS tùy biến của bạn nếu lớp này đã được viết riêng. */}
      <ul className="ml-footer-nav text-base"> {/* SỬA TẠI ĐÂY */}
        <li><a href="#" className="!text-base leading-none">About Mama Love</a></li>
        <li><a href="#" className="!text-base leading-none">Join the Free Community</a></li>
        <li><a href="#" className="!text-base leading-none">Manage My Account</a></li>
        <li><a href="#" className="!text-base leading-none">Get In Touch</a></li>
        <li><a href="#" className="!text-base leading-none">Terms & Privacy Policy</a></li>
        <li><a href="#" className="!text-base leading-none">Accessibility Statement</a></li>
        <li><a href="#" className="!text-base leading-none">Return Policy</a></li>
      </ul>
    </div>

    {/* Cột 3: CTA Box */}
    <div className="ml-hks-cta ml-light-bg">
      {/* 6. PHÓNG TO ICON NGÔI SAO:
         - Khối này đang chưa có thuộc tính kích thước, bạn có thể thêm: 'w-8 h-8' hoặc 'w-12 h-12' tùy ý để ngôi sao to lên. */}
      <img 
        src="https://cleanmama.com/wp-content/themes/cleanmama-new/images/stars-gray.svg" 
        alt="stars" 
        className="ml-stars-icon w-8 h-8" /* SỬA TẠI ĐÂY */
      />
      
      {/* 7. PHÓNG TO TIÊU ĐỀ KHỐI CTA:
         - Thêm 'text-2xl' hoặc 'text-3xl' để tên "Join Homekeeping Society" nổi bật hẳn lên. */}
      <h4 className="text-2xl font-bold">Join Homekeeping Society</h4> {/* SỬA TẠI ĐÂY */}
      
      {/* 8. PHÓNG TO TEXT MÔ TẢ KHỐI CTA:
         - Thêm 'text-base' hoặc 'text-lg' ngay tại đây. */}
      <p className="!text-base">Your secret to finally getting your home in order — once and for all!</p> {/* SỬA TẠI ĐÂY */}
      
      {/* 9. PHÓNG TO CHỮ CỦA NÚT "BECOME A MEMBER":
         - Thêm 'text-sm' hoặc 'text-base' kết hợp tăng độ đệm của nút như 'px-6 py-3' (padding ngang/dọc) để nút tự phình to ra theo chữ. */}
      <a href="#" className="ml-button-sm text-sm px-6 py-3 block text-center">BECOME A MEMBER</a> {/* SỬA TẠI ĐÂY */}
    </div>
  </div>

  {/* 10. PHÓNG TO DÒNG BẢN QUYỀN ĐẾ CHÂN TRANG:
     - Hiện tại đang để rất nhỏ là 'text-[10px]'. 
     - Bạn có thể tăng lên 'text-xs' (12px) hoặc 'text-sm' (14px). */}
  <div className="border-t border-black/5 mt-10 pt-8 text-center text-xs uppercase tracking-widest text-gray-500"> {/* SỬA TẠI ĐÂY (Ví dụ đổi sang text-xs) */}
    © 2026 MAMA LOVE • EVERYDAY A LITTLE SOMETHING®
  </div>
</footer>

  
</div>

  );
};

export default App;