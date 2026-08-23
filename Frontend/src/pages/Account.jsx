import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import TopAppBar from '../components/TopAppBar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import { useCustomerAuth } from '../context/CustomerAuthContext.jsx'
import customerAuthService from '../services/customerAuthService.js'
import { formatPrice, formatDateArabic } from '../utils/format.js'

const STATUS_LABELS = {
  Pending: 'قيد الانتظار',
  Preparing: 'جاري التجهيز',
  OnTheWay: 'في الطريق',
  Delivered: 'تم التسليم',
  Cancelled: 'ملغي',
}

export default function Account() {
  const { customer, logout } = useCustomerAuth()
  const navigate = useNavigate()

  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    customerAuthService
      .getMyOrders()
      .then(setOrders)
      .catch(() => setError('تعذر تحميل طلباتك.'))
      .finally(() => setLoading(false))
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="bg-background text-on-background min-h-screen font-body-md rtl pb-[80px] md:pb-0">
      <TopAppBar variant="back" />

      <main className="px-margin-mobile py-lg max-w-2xl mx-auto">
        <section className="bg-surface-container-lowest rounded-xl p-md shadow-[0px_4px_20px_rgba(45,52,54,0.04)] flex items-center justify-between mb-lg">
          <div>
            <h1 className="font-headline-md-mobile text-headline-md-mobile text-primary">{customer?.name}</h1>
            <p className="font-body-md text-body-md text-on-surface-variant" dir="ltr">{customer?.phone}</p>
          </div>
          <button
            onClick={handleLogout}
            className="border-1.5 border-secondary text-secondary rounded-full px-4 py-2 font-label-sm text-label-sm hover:bg-secondary-container transition-colors"
          >
            تسجيل الخروج
          </button>
        </section>

        <h2 className="font-title-lg text-title-lg text-on-surface mb-md">طلباتي</h2>

        {loading && <p className="font-body-md text-body-md text-on-surface-variant">جاري التحميل...</p>}
        {error && <p className="font-body-md text-body-md text-error">{error}</p>}
        {!loading && !error && orders.length === 0 && (
          <div className="text-center py-xl">
            <p className="font-body-md text-body-md text-on-surface-variant mb-md">لسه معملتش أي طلب.</p>
            <Link to="/products" className="bg-primary text-on-primary rounded-full px-6 py-3 font-label-sm text-label-sm">
              تصفح البوكيهات
            </Link>
          </div>
        )}

        <div className="space-y-sm">
          {orders.map((order, i) => (
            <Link
              key={i}
              to={`/track/${order.id ?? ''}`}
              className="block bg-surface-container-lowest rounded-xl p-md shadow-[0px_4px_20px_rgba(45,52,54,0.04)] hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-title-lg text-title-lg text-on-surface">{order.productName}</h3>
                <span className="font-label-sm text-label-sm text-primary bg-primary-container/30 px-3 py-1 rounded-full">
                  {STATUS_LABELS[order.status] || order.status}
                </span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {formatDateArabic(order.deliveryTime)} • {formatPrice(order.totalPrice)}
              </p>
            </Link>
          ))}
        </div>
      </main>

      <BottomNav active="account" />
    </div>
  )
}
