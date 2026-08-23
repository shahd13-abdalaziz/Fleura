import { Link } from 'react-router-dom'
import { useOrderDraft } from '../context/OrderDraftContext.jsx'
import { useCustomerAuth } from '../context/CustomerAuthContext.jsx'

const items = [
  { key: 'home', label: 'Home', icon: 'home', to: '/' },
  { key: 'shop', label: 'Shop', icon: 'redeem', to: '/products' },
]

export default function BottomNav({ active }) {
  const { lastOrder } = useOrderDraft()
  const { isAuthenticated } = useCustomerAuth()
  const trackHref = lastOrder ? `/track/${lastOrder.id}` : null
  const profileHref = isAuthenticated ? '/account' : '/login'

  return (
    <nav className="bg-surface/90 border-t border-outline-variant/20 shadow-[0px_-4px_20px_rgba(45,52,54,0.04)] fixed bottom-0 w-full rounded-t-xl z-50 flex justify-around items-center px-4 py-2 md:hidden font-label-sm text-label-sm">
      {items.map((item) => (
        <Link
          key={item.key}
          to={item.to}
          className={
            active === item.key
              ? 'flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-4 py-1 scale-110 transition-transform'
              : 'flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-transform'
          }
        >
          <span
            className="material-symbols-outlined"
            style={{ fontVariationSettings: active === item.key ? "'FILL' 1" : "'FILL' 0" }}
          >
            {item.icon}
          </span>
          <span className="mt-1">{item.label}</span>
        </Link>
      ))}

      {trackHref ? (
        <Link
          to={trackHref}
          className={
            active === 'track'
              ? 'flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-4 py-1 scale-110 transition-transform'
              : 'flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-transform'
          }
        >
          <span className="material-symbols-outlined">local_shipping</span>
          <span className="mt-1">Track</span>
        </Link>
      ) : (
        <span className="flex flex-col items-center justify-center text-on-surface-variant/40 cursor-not-allowed">
          <span className="material-symbols-outlined">local_shipping</span>
          <span className="mt-1">Track</span>
        </span>
      )}

      <Link
        to={profileHref}
        className={
          active === 'account'
            ? 'flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-4 py-1 scale-110 transition-transform'
            : 'flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-transform'
        }
      >
        <span className="material-symbols-outlined">person</span>
        <span className="mt-1">Profile</span>
      </Link>
    </nav>
  )
}
