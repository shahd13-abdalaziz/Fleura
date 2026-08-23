import { Link, useNavigate } from 'react-router-dom'
import { useOrderDraft } from '../context/OrderDraftContext.jsx'
import { formatPrice, formatDateArabic } from '../utils/format.js'

export default function OrderSuccess() {
  const navigate = useNavigate()
  const { lastOrder } = useOrderDraft()

  if (!lastOrder) {
    return (
      <div className="bg-background text-on-background min-h-screen flex flex-col items-center justify-center gap-4 px-margin-mobile text-center">
        <p className="font-body-md text-body-md text-on-surface-variant">مفيش طلب حديث نعرضه.</p>
        <Link to="/" className="bg-primary text-on-primary rounded-full px-6 py-3 font-label-sm text-label-sm">
          العودة للرئيسية
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col items-center justify-center font-body-md overflow-hidden relative selection:bg-primary-container selection:text-on-primary-container">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-surface-container-low rounded-full mix-blend-multiply filter blur-3xl opacity-50 z-0 pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-96 h-96 bg-primary-container rounded-full mix-blend-multiply filter blur-3xl opacity-20 z-0 pointer-events-none" />

      <main className="w-full max-w-md px-margin-mobile z-10 flex flex-col items-center text-center">
        {/* Illustration */}
        <div className="mb-lg fade-in-up flex justify-center items-center relative">
          <div className="absolute inset-0 bg-secondary-container rounded-full animate-ping opacity-20 scale-150" />
          <div className="w-32 h-32 bg-secondary-container rounded-full flex items-center justify-center shadow-[0px_12px_40px_rgba(45,52,54,0.08)]">
            <img
              className="w-16 h-16 object-contain z-10"
              alt="توليب متفتحة رمزًا للنجاح"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvc_opnLwOgoElaCfRjNUAMnbjj8kduZ5_G8zpZ-Cx1hcpRe-eIqyDnGs_T87gic7RjdFsDqR8MWa3C0vVm5xM-f7ZfQRb0Z2aACFrTYebuAzKHidKeUxBu-cDcR7XQ8Mz9WnpiPPoGGyweI-7OYyqdrp2ILBEMJnUXsghRwhjExdDX4XN-5ljXhc6YJNs9sHVR0Kc1_o62epMENH-ZAYwZeLblKbUmQHiuiq4-a_9f6ovl1Qgm1fA"
            />
          </div>
        </div>

        {/* Success Message */}
        <h1 className="font-headline-md-mobile text-headline-md-mobile text-primary mb-sm fade-in-up delay-1">
          تم تأكيد طلبك بنجاح
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant mb-lg fade-in-up delay-1 max-w-[280px]">
          شكراً لتسوقك معنا. سيتم تجهيز باقتك بكل حب وعناية.
        </p>

        {/* Order Details Card */}
        <div className="w-full bg-surface-container-lowest rounded-xl p-md shadow-[0px_4px_20px_rgba(45,52,54,0.04)] mb-xl fade-in-up delay-2">
          <div className="flex justify-between items-center py-xs border-b border-surface-variant">
            <span className="font-body-md text-body-md text-on-surface-variant">رقم الطلب</span>
            <span className="font-body-lg text-body-lg text-on-surface font-semibold">#{lastOrder.id}</span>
          </div>
          <div className="flex justify-between items-center py-sm border-b border-surface-variant">
            <span className="font-body-md text-body-md text-on-surface-variant">تاريخ التوصيل</span>
            <span className="font-body-md text-body-md text-on-surface">{formatDateArabic(lastOrder.deliveryTime)}</span>
          </div>
          <div className="flex justify-between items-center py-xs pt-sm">
            <span className="font-body-md text-body-md text-on-surface-variant">الإجمالي</span>
            <span className="font-title-lg text-title-lg text-primary">{formatPrice(lastOrder.totalPrice)}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="w-full flex flex-col gap-sm fade-in-up delay-3">
          <button
            onClick={() => navigate(`/track/${lastOrder.id}`)}
            className="w-full bg-primary text-on-primary font-label-sm text-label-sm py-4 rounded-full shadow-[0px_4px_20px_rgba(45,52,54,0.04)] hover:-translate-y-1 hover:shadow-[0px_8px_30px_rgba(123,84,85,0.2)] transition-all duration-300 flex items-center justify-center gap-xs"
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
              local_shipping
            </span>
            تتبع الطلب
          </button>
          <button
            onClick={() => navigate('/')}
            className="w-full border-1.5 border-secondary text-secondary font-label-sm text-label-sm py-4 rounded-full hover:bg-secondary-container hover:text-on-secondary-container transition-all duration-300"
          >
            العودة للرئيسية
          </button>
        </div>
      </main>
    </div>
  )
}
