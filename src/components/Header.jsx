import { useState } from "react";
import { Bike, Users, Compass, Menu, X, MessageSquare, BookOpen, Settings } from "lucide-react";

export default function Header({ currentTab, setCurrentTab }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [menuPanel, setMenuPanel] = useState("nav"); // "nav" | "auth" | "admin"
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const closeMenuAndReset = () => {
    setIsMenuOpen(false);
    setMenuPanel("nav");
    setPasswordInput("");
    setPasswordError("");
  };

  const handleVerifyAdmin = (e) => {
    if (e) e.preventDefault();
    if (passwordInput === "podigua2026") {
      localStorage.setItem("biker_admin_password", "podigua2026");
      setMenuPanel("admin");
      setPasswordInput("");
      setPasswordError("");
    } else {
      setPasswordError("密碼不正確，請再確認。");
    }
  };

  const [isAdminMode, setIsAdminMode] = useState(() => {
    if (typeof window === "undefined") return false;
    const params = new URLSearchParams(window.location.search);
    return params.has("admin") || params.has("debug") || params.has("beta");
  });

  const navItems = [
    { id: "home", label: "首頁", icon: Compass },
    { id: "trip", label: "行程", icon: Bike },
    { id: "route", label: "記錄", icon: BookOpen },
    { id: "reflections", label: "感想", icon: MessageSquare },
    { id: "members", label: "成員", icon: Users },
  ];

  return (
    <header className="bg-biker-navy-dark text-white shadow-md sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Title Section */}
        <div 
          className="flex items-center space-x-3 cursor-pointer" 
          onClick={() => {
            setCurrentTab("home");
            closeMenuAndReset();
          }}
        >
          <div className="bg-biker-orange p-2 rounded-full text-white shadow-sm flex items-center justify-center animate-bounce-slow">
            <Bike className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base md:text-xl font-bold tracking-tight text-white m-0">
              熟齡剖地瓜壯騎
            </h1>
            <p className="text-[10px] text-slate-300 font-light mt-0.5 hidden md:block">
              2026 富貴角燈塔至鵝鑾鼻燈塔壯騎紀錄
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? "bg-biker-orange text-white shadow"
                    : "text-slate-300 hover:text-white hover:bg-biker-navy/50"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Mobile Hamburger Menu Button */}
        <button
          onClick={() => isMenuOpen ? closeMenuAndReset() : setIsMenuOpen(true)}
          className="md:hidden p-1.5 text-slate-300 hover:text-white hover:bg-biker-navy/50 rounded-xl transition-colors cursor-pointer"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation Panel */}
      {isMenuOpen && (
        <div className={`md:hidden border-t border-slate-800 py-4 px-4 shadow-xl animate-zoom-in rounded-b-2xl transition-colors duration-300 ${
          menuPanel === "admin" ? "bg-[#253360]" : "bg-[#132354]"
        }`}>
          {menuPanel === "nav" && (
            <div className="flex flex-col space-y-3">
              {/* Title Area and Settings Trigger */}
              <div className="flex items-center justify-between pb-1 border-b border-slate-800/80">
                <span className="text-xs font-bold text-slate-400 tracking-wider">🗺️ 騎旅選單</span>
                {/* Gear Icon with 40x40px click area */}
                <button
                  type="button"
                  onClick={() => setMenuPanel("auth")}
                  className="w-10 h-10 -mr-2 flex items-center justify-center focus:outline-none transition-all duration-150 active:scale-95 cursor-pointer"
                  title="系統管理選單"
                >
                  <div className="w-7 h-7 flex items-center justify-center rounded-full border border-slate-700/50 text-slate-400 hover:text-slate-200 hover:bg-[#1d2d5f] bg-[#132354] transition-colors">
                    <Settings className="w-4 h-4" />
                  </div>
                </button>
              </div>

              {/* Prominent Home Card (橘色主按鈕) */}
              {(() => {
                const homeItem = navItems.find(i => i.id === "home");
                if (!homeItem) return null;
                const Icon = homeItem.icon;
                const isActive = currentTab === homeItem.id && (!window.location.hash || window.location.hash !== "#admin-diagnostics");
                return (
                  <button
                    onClick={() => {
                      setCurrentTab(homeItem.id);
                      if (window.location.hash) {
                        window.location.hash = "";
                      }
                      closeMenuAndReset();
                    }}
                    className={`w-full flex items-center justify-center space-x-2 p-2.5 rounded-xl text-sm font-bold transition-all duration-150 cursor-pointer border ${
                      isActive
                        ? "bg-biker-orange border-biker-orange text-white shadow-sm"
                        : "bg-[#1d2d5f] border-slate-700/50 text-slate-100 hover:bg-[#253975]"
                    }`}
                  >
                    <Icon className="w-4.5 h-4.5 flex-shrink-0" />
                    <span>{homeItem.label}</span>
                  </button>
                );
              })()}

              {/* 2x2 Grid for other items (行程, 記錄, 感想, 成員) - 較柔和的卡片式按鈕 */}
              <div className="grid grid-cols-2 gap-3">
                {navItems.filter(i => i.id !== "home").map((item) => {
                  const Icon = item.icon;
                  const isDiagnosticsActive = window.location.hash === "#admin-diagnostics";
                  const isActive = currentTab === item.id && !(item.id === "reflections" && isDiagnosticsActive);
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setCurrentTab(item.id);
                        if (window.location.hash) {
                          window.location.hash = "";
                        }
                        closeMenuAndReset();
                      }}
                      className={`flex flex-col items-center justify-center py-3.5 px-3 rounded-xl text-xs font-bold transition-all duration-150 cursor-pointer border space-y-1.5 shadow-sm ${
                        isActive
                          ? "bg-[#1c2e69] border-biker-orange text-biker-orange font-black"
                          : "bg-[#1d2d5f] border-slate-700/50 text-slate-300 hover:bg-[#253975] hover:text-white"
                      }`}
                    >
                      <div className={`p-1.5 rounded-full ${isActive ? "bg-biker-orange/15 text-biker-orange" : "bg-[#132354] text-slate-400"}`}>
                        <Icon className="w-4 h-4 flex-shrink-0" />
                      </div>
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Auth Mode - Password Verification Panel */}
          {menuPanel === "auth" && (
            <div className="flex flex-col space-y-3">
              <div className="flex items-center justify-between pb-1 border-b border-slate-800/80">
                <span className="text-xs font-bold text-slate-400 tracking-wider">🔒 管理者確認</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed py-1 text-left">
                此區為管理者工作區。若您只是瀏覽行程、照片或心得，請返回一般選單即可。
              </p>
              <form onSubmit={handleVerifyAdmin} className="flex flex-col space-y-2">
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="請輸入管理密碼"
                  className="bg-[#1d2d5f] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-biker-orange text-left"
                  autoFocus
                />
                {passwordError && (
                  <p className="text-[10px] text-red-400 pl-0.5 text-left">{passwordError}</p>
                )}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuPanel("nav");
                      setPasswordInput("");
                      setPasswordError("");
                    }}
                    className="py-2 rounded-xl border border-slate-700 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/50 transition-colors cursor-pointer"
                  >
                    取消返回
                  </button>
                  <button
                    type="submit"
                    className="py-2 rounded-xl bg-biker-orange hover:bg-opacity-90 text-xs font-bold text-white transition-colors cursor-pointer"
                  >
                    確認送出
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Admin Mode - Admin Workspace Panel */}
          {menuPanel === "admin" && (
            <div className="flex flex-col space-y-3">
              <div className="flex items-center justify-between pb-1 border-b border-slate-800/80">
                <span className="text-xs font-bold text-amber-400 tracking-wider">🛠️ 管理者工作區</span>
                <button
                  onClick={() => setMenuPanel("nav")}
                  className="text-[10px] font-bold text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                >
                  ← 返回一般選單
                </button>
              </div>

              <div className="flex flex-col space-y-2 text-[11px] text-left">
                <button
                  onClick={() => {
                    setCurrentTab("media");
                    closeMenuAndReset();
                  }}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#1d2d5f]/60 hover:bg-[#253975] text-slate-200 hover:text-white border border-slate-700/30 text-left transition-colors cursor-pointer"
                >
                  <span>影像管理</span>
                  <span className="text-[9px] text-slate-400">短影片與照片</span>
                </button>

                <button
                  onClick={() => {
                    setCurrentTab("reflections");
                    closeMenuAndReset();
                  }}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#1d2d5f]/60 hover:bg-[#253975] text-slate-200 hover:text-white border border-slate-700/30 text-left transition-colors cursor-pointer"
                >
                  <span>心得管理</span>
                  <span className="text-[9px] text-slate-400">心得中心入口</span>
                </button>

                <button
                  onClick={() => {
                    window.location.hash = "#admin-diagnostics";
                    setCurrentTab("reflections");
                    closeMenuAndReset();
                  }}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#1d2d5f]/60 hover:bg-[#253975] text-slate-200 hover:text-white border border-slate-700/30 text-left transition-colors cursor-pointer"
                >
                  <span>心得資料清理</span>
                  <span className="text-[9px] text-slate-400">清除測試資料</span>
                </button>

                <button
                  onClick={() => {
                    window.location.hash = "#admin-diagnostics";
                    setCurrentTab("reflections");
                    closeMenuAndReset();
                  }}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#1d2d5f]/60 hover:bg-[#253975] text-slate-200 hover:text-white border border-slate-700/30 text-left transition-colors cursor-pointer"
                >
                  <span>系統檢查</span>
                  <span className="text-[9px] text-slate-400">暫存診斷與修復</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
