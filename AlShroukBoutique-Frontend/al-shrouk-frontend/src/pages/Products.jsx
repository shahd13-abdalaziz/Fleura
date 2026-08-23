import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import TopAppBar from '../components/TopAppBar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import productService from '../services/productService.js'
import { formatPrice } from '../utils/format.js'

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')
  const [favorites, setFavorites] = useState(new Set())

  const activeCategory = searchParams.get('category') || 'الكل'

  useEffect(() => {
    productService
      .getAll()
      .then(setProducts)
      .catch(() => setError('تعذر تحميل البوكيهات، تأكد إن السيرفر شغال.'))
      .finally(() => setLoading(false))
  }, [])

  // Categories are built from real product data instead of a hardcoded list,
  // so this stays correct no matter what the admin names them.
  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category).filter(Boolean)))
    return ['الكل', ...unique]
  }, [products])

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const visible = products
    .filter((p) => activeCategory === 'الكل' || p.category === activeCategory)
    .filter((p) => p.name.includes(query))

  return (
    <div className="bg-background text-on-background antialiased min-h-screen flex flex-col font-body-md rtl pb-[80px] md:pb-0">
      <TopAppBar variant="menu" />

      <main className="flex-grow w-full px-margin-mobile md:px-margin-desktop py-lg">
        <div className="mb-lg">
          <h2 className="font-headline-md-mobile text-headline-md-mobile text-on-surface mb-md">البوكيهات</h2>

          {/* Search & Filters */}
          <div className="flex flex-col gap-sm">
            <div className="relative w-full">
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline">
                search
              </span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-[#FDF8F8] border border-[#F2D7D9] focus:border-primary focus:ring-1 focus:ring-primary rounded-full py-3 pr-10 pl-4 font-body-md text-on-surface transition-colors placeholder:text-outline outline-none"
                placeholder="ابحث عن بوكيه..."
                type="text"
              />
            </div>
            <div className="flex overflow-x-auto gap-xs pb-2 scrollbar-hide -mx-margin-mobile px-margin-mobile md:mx-0 md:px-0">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setSearchParams(c === 'الكل' ? {} : { category: c })}
                  className={
                    activeCategory === c
                      ? 'whitespace-nowrap px-4 py-1.5 rounded-full bg-primary-container text-on-primary-container font-label-sm border border-transparent transition-colors'
                      : 'whitespace-nowrap px-4 py-1.5 rounded-full bg-surface border border-[#F2D7D9] text-on-surface-variant hover:bg-[#FDF8F8] hover:border-primary transition-colors font-label-sm'
                  }
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loading && <p className="font-body-md text-body-md text-on-surface-variant">جاري التحميل...</p>}
        {error && <p className="font-body-md text-body-md text-error">{error}</p>}
        {!loading && !error && visible.length === 0 && (
          <p className="font-body-md text-body-md text-on-surface-variant">مفيش بوكيهات مطابقة للبحث.</p>
        )}

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md md:gap-lg">
          {visible.map((p) => (
            <div
              key={p.id}
              className="group bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0px_4px_20px_rgba(45,52,54,0.04)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative w-full aspect-[4/5] bg-surface-variant">
                <img className="w-full h-full object-cover" alt={p.name} src={p.imageUrl} />
                {p.category && (
                  <div className="absolute top-3 right-3 bg-[#F2D7D9] text-[#D4A5A5] px-3 py-1 rounded-full font-label-sm">
                    {p.category}
                  </div>
                )}
                <button
                  onClick={() => toggleFavorite(p.id)}
                  className={
                    favorites.has(p.id)
                      ? 'absolute top-3 left-3 bg-surface/80 backdrop-blur-sm p-2 rounded-full text-primary transition-colors shadow-sm'
                      : 'absolute top-3 left-3 bg-surface/80 backdrop-blur-sm p-2 rounded-full text-outline-variant hover:text-primary transition-colors shadow-sm'
                  }
                  style={{ fontVariationSettings: favorites.has(p.id) ? "'FILL' 1" : "'FILL' 0" }}
                  aria-label="إضافة للمفضلة"
                >
                  <span className="material-symbols-outlined">favorite</span>
                </button>
              </div>
              <div className="p-[24px]">
                <h3 className="font-title-lg text-title-lg text-on-surface mb-1">{p.name}</h3>
                <p className="font-body-md text-on-surface-variant mb-4 line-clamp-2">{p.description}</p>
                <div className="flex justify-between items-center">
                  <span className="font-headline-md-mobile text-headline-md-mobile text-primary">{formatPrice(p.price)}</span>
                  <Link
                    to={`/products/${p.id}`}
                    className="bg-primary text-on-primary rounded-full w-10 h-10 flex items-center justify-center hover:bg-on-primary-container transition-colors shadow-sm"
                    aria-label="إضافة للطلب"
                  >
                    <span className="material-symbols-outlined">add_shopping_cart</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <BottomNav active="shop" />

      {/* Footer (Desktop only) */}
      <footer className="w-full py-xl bg-surface-container-highest dark:bg-inverse-surface mt-auto hidden md:block">
        <div className="w-full px-margin-desktop grid grid-cols-1 md:grid-cols-4 gap-lg text-center md:text-left rtl">
          <div className="col-span-1 md:col-span-2">
            <span className="font-title-lg text-title-lg text-primary block mb-4">Al-Shrouk Boutique</span>
            <p className="font-body-md text-on-surface-variant">© 2024 Al-Shrouk Arabic Boutique. جميع الحقوق محفوظة.</p>
          </div>
          <div className="flex flex-col gap-2">
            <a className="text-on-surface-variant font-body-md text-body-md hover:text-primary underline transition-all" href="#">About Us</a>
            <a className="text-on-surface-variant font-body-md text-body-md hover:text-primary underline transition-all" href="#">Sustainability</a>
          </div>
          <div className="flex flex-col gap-2">
            <a className="text-on-surface-variant font-body-md text-body-md hover:text-primary underline transition-all" href="#">Shipping Policy</a>
            <a className="text-on-surface-variant font-body-md text-body-md hover:text-primary underline transition-all" href="#">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
