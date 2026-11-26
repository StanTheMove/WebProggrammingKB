import { useEffect, useState } from 'react';
import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const currentHour = new Date().getHours();
    const initialTheme = currentHour >= 7 && currentHour < 21 ? 'light' : 'dark';
    setTheme(initialTheme);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        theme === 'dark'
          ? 'dark bg-slate-950 text-slate-100'
          : 'bg-slate-50 text-slate-900'
      }`}
    >
      <main className="py-10 px-4 sm:px-8 max-w-4xl mx-auto font-sans space-y-6">
        <div className="flex justify-end">
          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-lg text-sm font-medium border shadow-sm transition cursor-pointer bg-white text-slate-800 border-slate-200 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700 dark:hover:bg-slate-700"
          >
            {theme === 'light' ? 'Нічний режим' : 'Денний режим'}
          </button>
        </div>

        <Header />
        <About />
        <Experience />
        <Education />
        <Reviews />
        <Footer />
      </main>

      <ContactForm />
    </div>
  );
}

export default App;