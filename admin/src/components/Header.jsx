import { Menu } from "lucide-react";

const Header = ({ onOpenMenu }) => {
  return (
    <header className="sticky top-0 z-30 flex justify-between items-center bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-3.5">
      <div className="flex items-center gap-3 min-w-0">
        {onOpenMenu && (
          <button
            type="button"
            onClick={onOpenMenu}
            className="lg:hidden p-2 rounded-md border border-gray-200 text-gray-700 hover:bg-gray-50 cursor-pointer"
            aria-label="Open navigation menu"
          >
            <Menu size={18} />
          </button>
        )}
        <div className="min-w-0">
          <h1 className="text-base sm:text-lg font-bold text-gray-900 truncate">
            Department of Agriculture
          </h1>
          <p className="text-xs text-gray-500">Nodal Officer Portal</p>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <div className="hidden sm:block text-right">
          <p className="text-sm font-semibold text-gray-800 leading-tight">
            Rohan Prakash
          </p>
          <p className="text-xs text-gray-500">rohanPrakash@gmail.com</p>
        </div>
        <img
          src="/assets/image.png"
          alt="Rohan Prakash"
          className="w-10 h-10 rounded-full object-cover border border-gray-200 bg-gray-100"
        />
      </div>
    </header>
  );
};

export default Header;
