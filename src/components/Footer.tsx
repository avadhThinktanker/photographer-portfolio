export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-8 mt-auto border-t border-gray-100 dark:border-neutral-800 bg-white dark:bg-black text-center">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-sm text-gray-500 dark:text-gray-400 font-light tracking-widest uppercase">
          &copy; {currentYear} Photographer Portfolio. All rights reserved.
        </p>
        <div className="mt-4 flex justify-center space-x-6">
          <a href="#" className="text-gray-400 hover:text-black dark:hover:text-white transition-colors">Instagram</a>
          <a href="#" className="text-gray-400 hover:text-black dark:hover:text-white transition-colors">Twitter</a>
          <a href="#" className="text-gray-400 hover:text-black dark:hover:text-white transition-colors">Email</a>
        </div>
      </div>
    </footer>
  );
}
