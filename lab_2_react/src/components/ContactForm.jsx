import { useEffect, useState } from "react";

export default function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!sessionStorage.getItem("contactModalDismissed")) {
        setIsOpen(true);
      }
    }, 60000);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem("contactModalDismissed", "true");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-white text-slate-900 p-6 rounded-xl max-w-md w-full shadow-2xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">Зворотний зв'язок</h3>
          <button onClick={handleClose} className="text-red-500 font-bold">✕</button>
        </div>
        <form action="https://formspree.io/f/mzerowko" method="POST" className="flex flex-col gap-3">
          <input type="text" name="name" placeholder="Ім'я" required className="border p-2 rounded" />
          <input type="email" name="email" placeholder="Email" required className="border p-2 rounded" />
          <input type="tel" name="phone" placeholder="Номер телефону" required className="border p-2 rounded" />
          <textarea name="message" placeholder="Повідомлення" rows="3" required className="border p-2 rounded" />
          <button type="submit" className="bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700">
            Надіслати
          </button>
        </form>
      </div>
    </div>
  );
}