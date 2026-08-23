import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import TopAppBar from '../components/TopAppBar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import orderService from '../services/orderService.js'
import { formatPrice, formatDateTimeArabic } from '../utils/format.js'

// The four stages that make up the visible timeline. "Cancelled" is
// handled separately below since it doesn't fit a forward progression.
const STEPS = [
  { key: 'Pending', title: 'تم استلام الطلب', icon: 'check' },
  { key: 'Preparing', title: 'جاري تجهيز الباقة', icon: 'local_florist' },
  { key: 'OnTheWay', title: 'في الطريق إليك', icon: 'two_wheeler' },
  { key: 'Delivered', title: 'تم التسليم', icon: 'home' },
]

export default function OrderTracking() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    orderService
      .track(id)
      .then(setOrder)
      .catch(() => setError('تعذر العثور على الطلب. تأكد من رقم الطلب.'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="font-body-md text-body-md text-on-surface-variant">جاري التحميل...</p>
      </div>
    )
  }

  if (error || !order) {
    return (
      <div className="min-h-screen flex items-center justify-center px-margin-mobile">
        <p className="font-body-md text-body-md text-error">{error}</p>
      </div>
    )
  }

  const currentIndex = STEPS.findIndex((s) => s.key === order.status)

  return (
    <div className="bg-background text-on-background font-body-md antialiased pb-xl md:pb-0">
      <TopAppBar variant="menu" />

      <main className="px-margin-mobile pt-sm pb-xl max-w-[600px] mx-auto md:max-w-none md:grid md:grid-cols-12 md:gap-gutter md:px-margin-desktop md:py-lg">
        <div className="md:col-span-12 mb-md">
          <div className="flex items-center gap-xs text-on-surface-variant mb-xs">
            <span className="material-symbols-outlined text-sm">local_shipping</span>
            <span className="font-label-sm text-label-sm uppercase tracking-wider">حالة الطلب</span>
          </div>
          <h2 className="font-headline-md-mobile text-headline-md-mobile md:font-headline-md md:text-headline-md text-primary mb-base">
            طلب #{order.id}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            موعد التوصيل المتوقع: {formatDateTimeArabic(order.deliveryTime)}
          </p>
        </div>

        {order.status === 'Cancelled' ? (
          <div className="md:col-span-12 mb-lg bg-surface-container-low rounded-xl p-md shadow-[0px_4px_20px_rgba(45,52,54,0.04)]">
            <p className="font-title-lg text-title-lg text-error">تم إلغاء هذا الطلب.</p>
          </div>
        ) : (
          /* Tracking Timeline */
          <div className="md:col-span-12 mb-lg bg-surface-container-low rounded-xl p-md shadow-[0px_4px_20px_rgba(45,52,54,0.04)]">
            <div className="relative">
              <div className="absolute right-[19px] top-4 bottom-4 w-0.5 bg-surface-variant" />
              <div
                className="absolute right-[19px] top-4 w-0.5 bg-primary transition-all duration-500"
                style={{ height: `${(currentIndex / (STEPS.length - 1)) * 100}%` }}
              />

              <div className="flex flex-col gap-lg">
                {STEPS.map((step, index) => {
                  const isDone = index < currentIndex
                  const isCurrent = index === currentIndex
                  const isUpcoming = index > currentIndex

                  return (
                    <div key={step.key} className="relative flex items-start gap-md z-10">
                      <div
                        className={
                          isUpcoming
                            ? 'flex-shrink-0 w-10 h-10 rounded-full bg-surface-container-high border-2 border-outline-variant flex items-center justify-center text-outline-variant'
                            : isCurrent
                            ? 'flex-shrink-0 w-10 h-10 rounded-full bg-surface-container-highest border-2 border-primary flex items-center justify-center text-primary shadow-sm relative'
                            : 'flex-shrink-0 w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary shadow-sm'
                        }
                      >
                        {isCurrent && <span className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />}
                        <span
                          className="material-symbols-outlined text-[20px]"
                          style={{ fontVariationSettings: isUpcoming ? "'FILL' 0" : "'FILL' 1" }}
                        >
                          {step.icon}
                        </span>
                      </div>
                      <div className={`pt-2 ${isUpcoming ? 'opacity-60' : ''}`}>
                        <h3 className={`font-title-lg text-title-lg mb-1 ${isCurrent ? 'text-primary' : 'text-on-surface'}`}>
                          {step.title}
                        </h3>
                        {isCurrent && (
                          <div className="inline-flex items-center gap-2 bg-[#F0F0F0] px-3 py-1 rounded-full mb-2">
                            <div className="w-2 h-2 rounded-full bg-[#2D3436] animate-pulse" />
                            <span className="font-label-sm text-label-sm text-[#2D3436]">جاري التنفيذ</span>
                          </div>
                        )}
                        {isUpcoming && <p className="font-body-md text-body-md text-on-surface-variant">قيد الانتظار</p>}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* Order Details Section */}
        <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-md">
          {/* Delivery Info Card */}
          <div className="bg-surface-container-low rounded-xl p-md shadow-[0px_4px_20px_rgba(45,52,54,0.04)]">
            <h4 className="font-title-lg text-title-lg text-primary mb-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px]">location_on</span>
              تفاصيل التوصيل
            </h4>
            <div className="space-y-sm">
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-1">المستلم</p>
                <p className="font-body-md text-body-md text-on-surface">{order.customerName}</p>
              </div>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-1">العنوان</p>
                <p className="font-body-md text-body-md text-on-surface">{order.deliveryAddress}</p>
              </div>
            </div>
          </div>

          {/* Bouquet Card */}
          <div className="bg-surface-container-low rounded-xl p-md shadow-[0px_4px_20px_rgba(45,52,54,0.04)] flex gap-md items-center">
            <div className="flex-grow">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-title-lg text-title-lg text-on-surface">{order.productName}</h4>
                <span className="font-label-sm text-label-sm text-on-surface-variant">x{order.quantity}</span>
              </div>
              <div className="flex items-center justify-between mt-2">
                <p className="font-body-md text-body-md font-semibold text-primary">{formatPrice(order.totalPrice)}</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <BottomNav active="track" />
    </div>
  )
}
