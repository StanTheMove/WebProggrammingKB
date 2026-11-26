import { useEffect, useState } from "react";

function Footer() {
  const [sysInfo, setSysInfo] = useState({ userAgent: "", platform: "" });

  useEffect(() => {
    const info = {
      userAgent: navigator.userAgent,
      platform: navigator.platform || "Unknown OS",
    };
    localStorage.setItem("systemInfoReact", JSON.stringify(info));

    const saved = JSON.parse(localStorage.getItem("systemInfoReact"));
    if (saved) {
      setSysInfo(saved);
    }
  }, []);

  return (
    <footer className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-100 dark:border-slate-700 text-center">
      <h2 className="text-lg font-bold text-slate-800 dark:text-white mb-2">Контакти</h2>
      <div className="flex justify-center gap-4 text-sm font-medium mb-3">
        <a 
          href="https://github.com/StanTheMove" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-sky-600 hover:text-sky-800 hover:underline transition font-semibold"
        >
          GitHub: Профіль StanTheMove
        </a>
      </div>
      <div className="text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-700 pt-3">
        <p><strong>ОС:</strong> {sysInfo.platform}</p>
        <p className="mt-1"><strong>Браузер:</strong> {sysInfo.userAgent}</p>
      </div>
    </footer>
  );
}

export default Footer;