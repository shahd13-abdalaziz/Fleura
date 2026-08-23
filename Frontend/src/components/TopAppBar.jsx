import { Link, useNavigate } from 'react-router-dom'
import { useCustomerAuth } from '../context/CustomerAuthContext.jsx'

export default function TopAppBar({ variant = 'menu' }) {
  const navigate = useNavigate()
  const { isAuthenticated, customer } = useCustomerAuth()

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

      {isAuthenticated ? (
        <Link
          to="/account"
          aria-label="حسابي"
          className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-primary scale-95 active:scale-90 transition-all duration-200"
          title={customer?.name}
        >
          <span className="material-symbols-outlined">account_circle</span>
        </Link>
      ) : (
        <Link
          to="/login"
          aria-label="تسجيل الدخول"
          className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-primary scale-95 active:scale-90 transition-all duration-200"
        >
          <span className="material-symbols-outlined">person</span>
        </Link>
      )}
    </header>
  )
}
