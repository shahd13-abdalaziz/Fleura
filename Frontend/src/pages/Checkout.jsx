import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import TopAppBar from '../components/TopAppBar.jsx'
import { useOrderDraft } from '../context/OrderDraftContext.jsx'
import { useCustomerAuth } from '../context/CustomerAuthContext.jsx'
import orderService from '../services/orderService.js'
import { formatPrice, formatDateArabic } from '../utils/format.js'
import { buildDeliveryTimeIso } from '../utils/timeSlots.js'

const DELIVERY_FEE = 35 // عرض فقط — الإجمالي المُرسل للسيرفر هو سعر البوكيه × الكمية فقط

export default function Checkout() {
  const navigate = useNavigate()
  const { draft, setLastOrder } = useOrderDraft()
  const { customer, isAuthenticated } = useCustomerAuth()

  const [name, setName] = useState(customer?.name || '')
  const [phone, setPhone] = useState(customer?.phone || '')
  const [address, setAddress] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  // لو حد فتح /checkout مباشرة من غير ما يختار بوكيه الأول
  if (!draft) {
    return (
      <div className="bg-background text-on-background min-h-screen flex flex-col items-center justify-center gap-4 px-margin-mobile text-center">
        <p className="font-body-md text-body-md text-on-surface-variant">
          لسه محددتش بوكيه. اختار بوكيه الأول عشان تقدر تكمل الطلب.
        </p>
        <Link to="/products" className="bg-primary text-on-primary rounded-full px-6 py-3 font-label-sm text-label-sm">
          تصفح البوكيهات
        </Link>
      </div>
    )
  }

  const subtotal = draft.product.price * draft.quantity
  const total = subtotal + DELIVERY_FEE

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      const order = await orderService.create({
        customerName: name,
        customerPhone: phone,
        customerEmail: null,
        productId: draft.product.id,
        quantity: draft.quantity,
        occasion: draft.product.category || 'طلب عام',
        cardMessage: draft.message || null,
        deliveryAddress: address,
        deliveryTime: buildDeliveryTimeIso(draft.date, draft.time),
      })
      setLastOrder(order)
      navigate('/order-success')
    } catch (err) {
      setError(err.response?.data?.message || 'حصل خطأ أثناء إرسال الطلب، حاول تاني.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col">
      <TopAppBar variant="back" />

      <main className="flex-grow px-margin-mobile py-md flex flex-col gap-md">
        {/* Step Indicator */}
        <div className="flex items-center justify-between px-xs">
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-sm text-label-sm mb-xs">1</div>
            <span className="font-label-sm text-label-sm text-primary">البوكيه</span>
          </div>
          <div className="flex-grow h-px bg-primary mx-xs" />
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-label-sm text-label-sm mb-xs ring-2 ring-primary ring-offset-2 ring-offset-background">2</div>
            <span className="font-label-sm text-label-sm text-primary font-bold">ملخص الطلب</span>
          </div>
          <div className="flex-grow h-px bg-outline-variant mx-xs" />
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-label-sm text-label-sm mb-xs">3</div>
            <span className="font-label-sm text-label-sm text-on-surface-variant">التأكيد</span>
          </div>
        </div>

        <h1 className="font-headline-md-mobile text-headline-md-mobile text-primary mt-sm mb-xs">ملخص الطلب</h1>

        {/* Order Summary Card */}
        <section className="bg-surface-container-lowest rounded-xl shadow-[0px_4px_20px_rgba(45,52,54,0.04)] p-md flex flex-col gap-sm">
          <div className="flex gap-sm items-start">
            <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0 bg-surface-container-high">
              <img className="w-full h-full object-cover" alt={draft.product.name} src={draft.product.imageUrl} />
            </div>
            <div className="flex flex-col justify-between h-full py-xs">
              <div>
                <h2 className="font-title-lg text-title-lg text-on-surface">{draft.product.name}</h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                  الكمية: {draft.quantity} • {formatDateArabic(draft.date)} • {draft.time}
                </p>
              </div>
              <span className="font-title-lg text-title-lg text-primary mt-2">{formatPrice(subtotal)}</span>
            </div>
          </div>
          {draft.message && (
            <>
              <div className="h-px w-full bg-outline-variant/30 my-xs" />
              <div>
                <h3 className="font-label-sm text-label-sm text-on-surface-variant mb-1">الرسالة المرفقة</h3>
                <p className="font-body-md text-body-md text-on-surface bg-surface-container-low p-3 rounded-lg italic">
                  "{draft.message}"
                </p>
              </div>
            </>
          )}
        </section>

        {/* Delivery Details Form */}
        <form onSubmit={handleSubmit}>
          <section className="bg-surface-container-lowest rounded-xl shadow-[0px_4px_20px_rgba(45,52,54,0.04)] p-md flex flex-col gap-sm">
            <h2 className="font-title-lg text-title-lg text-primary border-b border-outline-variant/30 pb-2">تفاصيل التوصيل</h2>

            {isAuthenticated && (
              <p className="font-label-sm text-label-sm text-secondary bg-secondary-container/30 rounded-lg px-3 py-2">
                الطلب هيتربط بحسابك ({customer?.phone}) وهتلاقيه في "حسابي".
              </p>
            )}

            {error && <p className="font-body-md text-body-md text-error">{error}</p>}

            <div className="flex flex-col gap-xs mt-2">
              <label className="font-label-sm text-label-sm text-on-surface-variant" htmlFor="recipient">اسم المستلم</label>
              <input
                id="recipient"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="bg-[#FDF8F8] border border-[#F2D7D9] rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                type="text"
              />
            </div>
            <div className="flex flex-col gap-xs mt-2">
              <label className="font-label-sm text-label-sm text-on-surface-variant" htmlFor="phone">رقم الجوال</label>
              <input
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="bg-[#FDF8F8] border border-[#F2D7D9] rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface text-right focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                dir="ltr"
                type="tel"
              />
            </div>
            <div className="flex flex-col gap-xs mt-2">
              <label className="font-label-sm text-label-sm text-on-surface-variant" htmlFor="address">العنوان</label>
              <textarea
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
                className="bg-[#FDF8F8] border border-[#F2D7D9] rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                rows={2}
              />
            </div>
          </section>

          {/* Price Breakdown */}
          <section className="bg-surface-container-lowest rounded-xl shadow-[0px_4px_20px_rgba(45,52,54,0.04)] p-md flex flex-col gap-xs mt-sm">
            <div className="flex justify-between items-center">
              <span className="font-body-md text-body-md text-on-surface-variant">المجموع الفرعي</span>
              <span className="font-body-md text-body-md text-on-surface">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-body-md text-body-md text-on-surface-variant">رسوم التوصيل</span>
              <span className="font-body-md text-body-md text-on-surface">{formatPrice(DELIVERY_FEE)}</span>
            </div>
            <div className="h-px w-full bg-outline-variant/30 my-2" />
            <div className="flex justify-between items-center">
              <span className="font-title-lg text-title-lg text-primary">الإجمالي</span>
              <span className="font-headline-md-mobile text-headline-md-mobile text-primary font-bold">{formatPrice(total)}</span>
            </div>
          </section>

          <div className="h-16" />

          {/* Fixed Bottom Action */}
          <div className="fixed bottom-0 left-0 w-full bg-surface/90 backdrop-blur-md border-t border-outline-variant/20 p-margin-mobile z-40 pb-[max(env(safe-area-inset-bottom),20px)] shadow-[0px_-4px_20px_rgba(45,52,54,0.04)]">
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-primary hover:bg-primary/90 text-on-primary font-title-lg text-title-lg py-4 rounded-full transition-transform active:scale-[0.98] shadow-sm flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {submitting ? 'جاري إرسال الطلب...' : 'تأكيد الطلب والمتابعة'}
              {!submitting && <span className="material-symbols-outlined">arrow_back</span>}
            </button>
          </div>
        </form>
      </main>
    </div>
  )
}
