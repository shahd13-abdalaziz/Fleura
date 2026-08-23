import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import TopAppBar from '../components/TopAppBar.jsx'
import productService from '../services/productService.js'
import { useOrderDraft } from '../context/OrderDraftContext.jsx'
import { formatPrice } from '../utils/format.js'
import { timeSlots } from '../utils/timeSlots.js'

const todayIso = () => new Date().toISOString().slice(0, 10)

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { setDraft } = useOrderDraft()

  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')
  const [date, setDate] = useState(todayIso())
  const [time, setTime] = useState(timeSlots[0].label)
  const [favorite, setFavorite] = useState(false)

  useEffect(() => {
    setLoading(true)
    setError(null)
    Promise.all([productService.getById(id), productService.getAll()])
      .then(([current, all]) => {
        setProduct(current)
        setRelated(all.filter((p) => p.id !== current.id).slice(0, 3))
      })
      .catch(() => setError('تعذر تحميل بيانات البوكيه.'))
      .finally(() => setLoading(false))
  }, [id])

  const handleAddToOrder = () => {
    setDraft({ product, quantity, message, date, time })
    navigate('/checkout')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="font-body-md text-body-md text-on-surface-variant">جاري التحميل...</p>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="font-body-md text-body-md text-error">{error || 'البوكيه غير موجود'}</p>
        <Link to="/products" className="text-primary underline">العودة للبوكيهات</Link>
      </div>
    )
  }

  return (
    <div className="bg-surface text-on-surface font-body-md min-h-screen pb-24 md:pb-0 rtl">
      <TopAppBar variant="back" />

      <main>
        {/* Product Image Gallery */}
        <section className="relative w-full h-[442px] bg-surface-container-low">
          <div className="w-full h-full overflow-hidden relative">
            <img className="w-full h-full object-cover rounded-b-3xl" alt={product.name} src={product.imageUrl} />
          </div>
          {product.category && (
            <div className="absolute top-4 right-margin-mobile flex flex-col gap-2">
              <span className="bg-[#F2D7D9] text-[#D4A5A5] px-3 py-1 rounded-full font-label-sm text-label-sm shadow-[0px_4px_20px_rgba(45,52,54,0.04)]">
                {product.category}
              </span>
            </div>
          )}
        </section>

        {/* Product Details */}
        <section className="px-margin-mobile mt-lg">
          <div className="flex justify-between items-start mb-sm">
            <h2 className="font-headline-md-mobile text-headline-md-mobile text-primary">{product.name}</h2>
            <button
              onClick={() => setFavorite((f) => !f)}
              className="text-on-surface-variant hover:text-primary transition-colors"
              aria-label="إضافة للمفضلة"
              style={{ fontVariationSettings: favorite ? "'FILL' 1" : "'FILL' 0" }}
            >
              <span className="material-symbols-outlined">favorite_border</span>
            </button>
          </div>
          <p className="font-title-lg text-title-lg text-on-surface-variant mb-md">{formatPrice(product.price)}</p>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-lg">
            {product.description}
          </p>

          {!product.isAvailable && (
            <p className="font-label-sm text-label-sm text-error mb-md">هذا البوكيه غير متاح حاليًا للطلب.</p>
          )}

          {/* Quantity Picker */}
          <div className="flex items-center justify-between py-md border-t border-b border-outline-variant/30 mb-lg">
            <span className="font-body-md text-body-md text-on-surface-variant">الكمية</span>
            <div className="flex items-center gap-4 border-1.5 border-secondary rounded-full px-4 py-1">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="text-secondary hover:text-primary transition-colors"
                aria-label="إنقاص الكمية"
              >
                <span className="material-symbols-outlined text-sm">remove</span>
              </button>
              <span className="font-body-md text-body-md text-on-surface w-6 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="text-secondary hover:text-primary transition-colors"
                aria-label="زيادة الكمية"
              >
                <span className="material-symbols-outlined text-sm">add</span>
              </button>
            </div>
          </div>

          {/* Customization Options */}
          <div className="space-y-lg mb-xl">
            <div>
              <label className="block font-title-lg text-title-lg text-primary mb-sm" htmlFor="message">
                رسالة شخصية <span className="text-sm font-normal text-on-surface-variant">(اختياري)</span>
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-[#FDF8F8] border border-[#F2D7D9] rounded-xl p-4 focus:ring-0 focus:border-primary transition-colors font-body-md text-body-md text-on-surface resize-none placeholder-on-surface-variant/50"
                placeholder="اكتب رسالتك هنا لتُرفق ببطاقة أنيقة مع البوكيه..."
                rows={3}
              />
            </div>

            <div>
              <label className="block font-title-lg text-title-lg text-primary mb-sm">موعد التوصيل</label>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <span className="material-symbols-outlined text-on-surface-variant">calendar_today</span>
                  </div>
                  <input
                    className="w-full bg-[#FDF8F8] border border-[#F2D7D9] rounded-xl py-3 pr-10 pl-3 focus:ring-0 focus:border-primary transition-colors font-body-md text-body-md text-on-surface"
                    type="date"
                    min={todayIso()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <span className="material-symbols-outlined text-on-surface-variant">schedule</span>
                  </div>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-[#FDF8F8] border border-[#F2D7D9] rounded-xl py-3 pr-10 pl-3 focus:ring-0 focus:border-primary transition-colors font-body-md text-body-md text-on-surface appearance-none"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot.label}>{slot.label}</option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <span className="material-symbols-outlined text-on-surface-variant">expand_more</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Add to Order Action Bar (Mobile) */}
          <div className="fixed bottom-0 left-0 w-full bg-surface/95 backdrop-blur-md border-t border-outline-variant/20 p-4 z-40 md:static md:bg-transparent md:border-none md:p-0 md:mb-xl flex items-center justify-between gap-4">
            <div className="md:hidden flex flex-col">
              <span className="font-label-sm text-label-sm text-on-surface-variant">المجموع</span>
              <span className="font-title-lg text-title-lg text-primary">{formatPrice(product.price * quantity)}</span>
            </div>
            <button
              onClick={handleAddToOrder}
              disabled={!product.isAvailable}
              className="flex-1 bg-primary text-on-primary rounded-full py-4 font-title-lg text-title-lg hover:bg-primary/90 transition-colors shadow-[0px_12px_40px_rgba(45,52,54,0.08)] md:shadow-none disabled:opacity-50 disabled:cursor-not-allowed"
            >
              إضافة للطلب
            </button>
          </div>
        </section>

        {/* Related Bouquets */}
        {related.length > 0 && (
          <section className="mt-xl px-margin-mobile mb-xl">
            <div className="flex justify-between items-end mb-md">
              <h3 className="font-headline-md-mobile text-headline-md-mobile text-primary">قد يعجبك أيضاً</h3>
              <Link
                to="/products"
                className="font-label-sm text-label-sm text-secondary hover:text-primary transition-colors flex items-center gap-1"
              >
                عرض الكل
                <span className="material-symbols-outlined text-sm">arrow_back</span>
              </Link>
            </div>
            <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 snap-x">
              {related.map((p) => (
                <Link
                  key={p.id}
                  to={`/products/${p.id}`}
                  className="min-w-[200px] snap-start bg-surface rounded-xl shadow-[0px_4px_20px_rgba(45,52,54,0.04)] overflow-hidden hover:-translate-y-1 transition-transform cursor-pointer"
                >
                  <div className="w-full aspect-[4/5] relative">
                    <img className="w-full h-full object-cover" alt={p.name} src={p.imageUrl} />
                  </div>
                  <div className="p-4 text-right">
                    <h4 className="font-title-lg text-title-lg text-on-surface mb-1 truncate">{p.name}</h4>
                    <p className="font-body-md text-body-md text-primary">{formatPrice(p.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full py-xl bg-surface-container-highest dark:bg-inverse-surface mt-xl pb-32 md:pb-xl">
        <div className="w-full px-margin-desktop grid grid-cols-1 md:grid-cols-4 gap-lg text-center md:text-left rtl">
          <div>
            <h4 className="font-title-lg text-title-lg text-primary mb-4 font-bold">Al-Shrouk Boutique</h4>
            <p className="text-on-surface-variant font-body-md text-body-md text-sm">
              نسعى لتقديم أجمل الإبداعات الزهرية التي تلامس القلوب وتزين لحظاتكم السعيدة.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <a className="text-on-surface-variant hover:text-primary underline transition-all font-body-md text-body-md" href="#">About Us</a>
            <a className="text-on-surface-variant hover:text-primary underline transition-all font-body-md text-body-md" href="#">Sustainability</a>
            <a className="text-on-surface-variant hover:text-primary underline transition-all font-body-md text-body-md" href="#">Shipping Policy</a>
            <a className="text-on-surface-variant hover:text-primary underline transition-all font-body-md text-body-md" href="#">Contact</a>
          </div>
          <div className="md:col-span-2 pt-8 md:pt-0 border-t border-outline-variant/20 md:border-none mt-4 md:mt-0">
            <p className="text-on-surface-variant font-body-md text-body-md">© 2024 Al-Shrouk Arabic Boutique. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
