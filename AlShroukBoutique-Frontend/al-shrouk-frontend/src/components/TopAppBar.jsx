import { Link, useNavigate } from 'react-router-dom'

export default function TopAppBar({ variant = 'menu', cartCount = 0 }) {
  const navigate = useNavigate()

  return (
    <header className="w-full sticky top-0 z-20 bg-surface/80 backdrop-blur-md shadow-sm flex items-center justify-between px-margin-mobile py-4">
      {variant === 'back' ? (
        <button
          onClick={() => navigate(-1)}
          aria-label="رجوع"
          className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-primary scale-95 active:scale-90 transition-all duration-200"
        >
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      ) : (
        <button
          aria-label="القائمة"
          className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-primary scale-95 active:scale-90 transition-all duration-200"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
      )}

      <Link to="/" className="font-title-lg text-title-lg text-primary">
        Al-Shrouk Boutique
      </Link>

      <Link
        to="/checkout"
        aria-label="السلة"
        className="relative w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-primary scale-95 active:scale-90 transition-all duration-200"
      >
        <span className="material-symbols-outlined">shopping_bag</span>
        {cartCount > 0 && (
          <span className="absolute top-0.5 left-0.5 bg-primary text-on-primary text-[10px] leading-none w-4 h-4 rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </Link>
    </header>
  )
}
