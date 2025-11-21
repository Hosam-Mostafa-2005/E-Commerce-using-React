import { useState } from "react"; // 💡 يجب استيراد useState هنا
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import ProductPage from "./components/ProductPage";
import Navbar from "./components/Navbar";

function App() {
  // 1. تعريف حالة الـ Sidebar
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <Router>
      {/* الحاوية الرئيسية للشاشة بالكامل */}
      <div className="flex h-screen bg-gray-100 relative">
        {/* الشريط الجانبي (Sidebar) - تمرير الحالة والـ Setter */}
        {/* تم تغيير div خارجي إلى استخدام مكون Sidebar مباشرة مع الـ props */}
        {/* لاحظ أن الـ Sidebar نفسه أصبح يتحكم في عرضه بناءً على حالة isOpen */}
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

        {/* 2. طبقة الـ Overlay (للموبايل عند فتح الـ Sidebar) */}
        {/* هذا يغطي الشاشة عند فتح الـ Sidebar على الأجهزة الصغيرة */}
        {isSidebarOpen && (
          <div
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black bg-opacity-50 z-10 md:hidden"
          />
        )}

        {/* المحتوى الرئيسي (Main Content) - قابل للتمرير */}
        {/* يجب تعديل محاذاة شريط التنقل لتضمين زر الفتح */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          {/* 3. شريط التنقل (Navbar) */}
          <header className="sticky  top-0 z-10 bg-white shadow-md flex items-center">
            {/* زر فتح الـ Sidebar (يظهر فقط على الشاشات الصغيرة) */}
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="p-4 text-indigo-700 hover:text-indigo-900 md:hidden"
              aria-label="Open Sidebar"
            >
              <span className="text-xl font-bold">☰</span> {/* Icon */}
            </button>
            <Navbar />
          </header>

          {/* 4. حاوية التوجيه (Routes) */}
          <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
            <Routes>
              <Route path="/" element={<MainContent />} />
              <Route path="/product/:id" element={<ProductPage />} />
              <Route
                path="*"
                element={
                  <div className="flex items-center justify-center h-full text-gray-500 text-2xl font-semibold">
                    404 - Page Not Found
                  </div>
                }
              />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
