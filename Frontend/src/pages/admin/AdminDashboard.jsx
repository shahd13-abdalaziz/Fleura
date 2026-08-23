import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import orderService from '../../services/orderService.js'
import { formatPrice } from '../../utils/format.js'

const navItems = [
  { icon: 'dashboard', label: 'Dashboard', active: true },
  { icon: 'local_florist', label: 'Bouquets' },
  { icon: 'shopping_cart', label: 'Orders' },
  { icon: 'group', label: 'Customers' },
  { icon: 'settings', label: 'Settings' },
]

const STATUS_STYLE = {
  Pending: { label: 'جديد', bg: '#F2D7D9', color: '#D4A5A5' },
  Preparing: { label: 'تجهيز', bg: '#F0F0F0', color: '#2D3436' },
  OnTheWay: { label: 'في الطريق', bg: '#E5EEF7', color: '#4A6FA5' },
  Delivered: { label: 'مكتمل', bg: '#E8F0E5', color: '#8DA47E' },
  Cancelled: { label: 'ملغي', bg: '#FBE4E4', color: '#B33A3A' },
}

export default function AdminDashboard() {
  const { admin, logout } = useAuth()
  const navigate = useNavigate()

  const [drawerOpen, setDrawerOpen] = useState(false)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    orderService
      .getAll()
      .then(setOrders)
      .catch(() => setError('تعذر تحميل الطلبات.'))
      .finally(() => setLoading(false))
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  // Stats derived from the real order list — no separate backend endpoint needed for this foundation.
  const totalOrders = orders.length
  const totalSales = orders.reduce((sum, o) => sum + o.totalPrice, 0)
  const newOrdersCount = orders.filter((o) => o.status === 'Pending').length
  const preparingCount = orders.filter((o) => o.status === 'Preparing').length
  const recentOrders = orders.slice(0, 3)

  return (
    <div className="bg-background text-on-background font-body-md rtl w-full min-h-screen overflow-x-hidden">
      {/* Drawer Overlay */}
      {drawerOpen && (
        <div
          className="fixed inset-0 bg-on-surface/50 z-30 backdrop-blur-sm transition-opacity duration-300"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      {/* Navigation Drawer */}
      <nav
        className={`bg-surface-container-low dark:bg-inverse-surface text-secondary dark:text-secondary-fixed-dim font-body-md text-body-md h-full w-64 rounded-l-xl bg-surface-container-low border-l border-outline-variant/30 shadow-sm ease-in-out duration-200 flex flex-col h-screen fixed right-0 top-0 py-lg z-40 transition-transform ${
          drawerOpen ? 'drawer-open' : 'drawer-closed'
        }`}
      >
        <div className="px-margin-mobile mb-lg">
          <h2 className="font-title-lg text-title-lg text-primary mb-md">Al-Shrouk Boutique</h2>
          <div className="flex items-center gap-sm">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-variant flex items-center justify-center">
              <span className="material-symbols-outlined text-primary">person</span>
            </div>
            <div>
              <h3 className="font-title-lg text-title-lg text-on-surface text-sm">{admin?.fullName || 'الأدمن'}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant text-xs">Boutique Manager</p>
              <p className="font-label-sm text-label-sm text-primary text-[10px] mt-1">Admin Panel</p>
            </div>
          </div>
        </div>
        <ul className="flex-1 flex flex-col gap-xs">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                className={
                  item.active
                    ? 'bg-secondary-container text-on-secondary-container rounded-full mx-2 px-4 py-3 flex items-center gap-md'
                    : 'text-on-surface-variant hover:bg-surface-container-high rounded-full mx-2 px-4 py-3 transition-all flex items-center gap-md'
                }
                href="#"
              >
                <span
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: item.active ? "'FILL' 1" : "'FILL' 0" }}
                >
                  {item.icon}
                </span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="px-2">
          <button
            onClick={handleLogout}
            className="w-full text-error hover:bg-error-container rounded-full px-4 py-3 flex items-center gap-md transition-all"
          >
            <span className="material-symbols-outlined">logout</span>
            تسجيل الخروج
          </button>
        </div>
      </nav>

      {/* Top App Bar */}
      <header className="bg-surface dark:bg-on-background text-primary dark:text-primary-fixed-dim font-title-lg text-title-lg md:font-display-lg md:text-display-lg w-full top-0 sticky bg-surface/80 backdrop-blur-md shadow-sm dark:shadow-none flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 w-full rtl z-20">
        <button
          onClick={() => setDrawerOpen((o) => !o)}
          className="scale-95 transition-transform duration-200 active:scale-90 text-on-surface-variant hover:text-primary transition-colors duration-300 flex items-center justify-center w-10 h-10"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
        <h1 className="font-display-lg text-display-lg text-primary dark:text-primary-fixed-dim text-lg md:text-2xl font-bold tracking-tight">
          Al-Shrouk Boutique
        </h1>
        <button
          onClick={handleLogout}
          aria-label="تسجيل الخروج"
          className="scale-95 transition-transform duration-200 active:scale-90 text-on-surface-variant hover:text-primary transition-colors duration-300 flex items-center justify-center w-10 h-10"
        >
          <span className="material-symbols-outlined">logout</span>
        </button>
      </header>

      {/* Main Content Canvas */}
      <main className="px-margin-mobile py-lg pb-xl mb-xl space-y-lg max-w-7xl mx-auto">
        <section className="mb-sm">
          <h2 className="font-headline-md-mobile text-headline-md-mobile text-on-surface mb-1">
            مرحباً {admin?.fullName || ''}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">إليك نظرة عامة على أداء المتجر اليوم.</p>
        </section>

        {error && <p className="font-body-md text-body-md text-error">{error}</p>}
        {loading && <p className="font-body-md text-body-md text-on-surface-variant">جاري التحميل...</p>}

        {!loading && !error && (
          <>
            {/* Stats Bento Grid */}
            <section className="grid grid-cols-2 gap-sm">
              <div className="bg-surface-container-lowest rounded-xl p-md shadow-[0px_4px_20px_rgba(45,52,54,0.04)] border border-outline-variant/10 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110" />
                <div className="flex items-center gap-xs text-on-surface-variant mb-sm relative z-10">
                  <span className="material-symbols-outlined text-sm">shopping_cart</span>
                  <span className="font-label-sm text-label-sm">الطلبات</span>
                </div>
                <div className="relative z-10">
                  <span className="font-display-lg-mobile text-display-lg-mobile text-primary">{totalOrders}</span>
                </div>
              </div>

              <div className="bg-surface-container-lowest rounded-xl p-md shadow-[0px_4px_20px_rgba(45,52,54,0.04)] border border-outline-variant/10 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110" />
                <div className="flex items-center gap-xs text-on-surface-variant mb-sm relative z-10">
                  <span className="material-symbols-outlined text-sm">payments</span>
                  <span className="font-label-sm text-label-sm">المبيعات</span>
                </div>
                <div className="relative z-10">
                  <span className="font-display-lg-mobile text-display-lg-mobile text-secondary">{formatPrice(totalSales)}</span>
                </div>
              </div>

              <div className="bg-surface-container-lowest rounded-xl p-md shadow-[0px_4px_20px_rgba(45,52,54,0.04)] border border-outline-variant/10 flex items-center justify-between hover:-translate-y-1 transition-transform duration-300 col-span-2">
                <div className="flex items-center gap-md">
                  <div className="w-12 h-12 rounded-full bg-[#F2D7D9] flex items-center justify-center text-[#D4A5A5]">
                    <span className="material-symbols-outlined">fiber_new</span>
                  </div>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">طلبات جديدة</p>
                    <p className="font-headline-md-mobile text-headline-md-mobile text-on-surface">{newOrdersCount}</p>
                  </div>
                </div>
              </div>

              <div className="bg-surface-container-lowest rounded-xl p-md shadow-[0px_4px_20px_rgba(45,52,54,0.04)] border border-outline-variant/10 flex items-center justify-between hover:-translate-y-1 transition-transform duration-300 col-span-2">
                <div className="flex items-center gap-md">
                  <div className="w-12 h-12 rounded-full bg-[#F0F0F0] flex items-center justify-center text-[#2D3436]">
                    <span className="material-symbols-outlined">inventory_2</span>
                  </div>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">قيد التجهيز</p>
                    <p className="font-headline-md-mobile text-headline-md-mobile text-on-surface">{preparingCount}</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Recent Orders List */}
            <section>
              <div className="flex justify-between items-center mb-md">
                <h3 className="font-title-lg text-title-lg text-on-surface">أحدث الطلبات</h3>
              </div>
              {recentOrders.length === 0 ? (
                <p className="font-body-md text-body-md text-on-surface-variant">مفيش طلبات لسه.</p>
              ) : (
                <div className="space-y-sm">
                  {recentOrders.map((order, i) => {
                    const style = STATUS_STYLE[order.status] || STATUS_STYLE.Pending
                    return (
                      <div
                        key={i}
                        className="bg-surface-container-lowest rounded-xl p-md shadow-[0px_4px_20px_rgba(45,52,54,0.04)] border border-outline-variant/10 flex items-center justify-between group hover:shadow-[0px_12px_40px_rgba(45,52,54,0.08)] transition-all duration-300"
                      >
                        <div className="flex items-center gap-md">
                          <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-on-surface-variant group-hover:bg-primary-container/20 group-hover:text-primary transition-colors">
                            <span className="material-symbols-outlined">receipt_long</span>
                          </div>
                          <div>
                            <p className="font-title-lg text-title-lg text-on-surface text-sm">{order.productName}</p>
                            <p className="font-body-md text-body-md text-on-surface-variant text-xs">{order.customerName}</p>
                          </div>
                        </div>
                        <span
                          className="px-3 py-1 font-label-sm text-label-sm rounded-full"
                          style={{ backgroundColor: style.bg, color: style.color }}
                        >
                          {style.label}
                        </span>
                      </div>
                    )
                  })}
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  )
}
