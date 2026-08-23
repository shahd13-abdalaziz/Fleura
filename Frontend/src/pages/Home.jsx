import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import TopAppBar from '../components/TopAppBar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import productService from '../services/productService.js'
import { formatPrice } from '../utils/format.js'

const occasions = [
  {
    label: 'أعياد ميلاد',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDgnJkB_1EbxpHjteslbL0l44iDmSQCwdZqPoyYKiOS_LubaJQlIjcovl6H5bwRFEP5AggPJtw4agqEO6DB09vVLCu0Vx-yuHT1Stx6I5bUra0mq6Ao_aKeXxqMrCtkVvObhuZlQ9jbxsdYBebGRI_OIAqsbn_z5sPREew_oeWcZQ6AbleXe7sfpBphjacSIkp2JWNN3gJdRQe3i4uRQ79LGa2IzK0-c57ooEiPPh-A2CKO25SNRRSC',
  },
  {
    label: 'زفاف',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAjw5fcRpCYMpo-QZG1Rf984OlnNxAb5SqO_ELECUgArbV2m-thcA6v1tauucYLX1SLVWqiCA-oJ-kwshkXrUr6spexTwYy2pHNNL1VUQvYZQ1XB-hpLp-okPcbly7ovyKcA8AeoI9d-WcbC18LMW02lLSY_oL3JVRruGb3-ajlfIS4sg52GYa5XpnmfXgqSD55MhOu_NN9A2VbXFmdjtkLGEFDWANsxlBje_1lqd-TV-P7pPlHD_TP',
  },
  {
    label: 'ذكرى زواج',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDt5w5OzSPShoTLlcTy_h9S8CRHJjqO-PMKHqgKpbiGbGF8-2QyMDlso1BKqUqeldroJijm6G1ZIGnkLx1ryMITIXmye5t2APBC8DRrQcrz4q3n_Kl1VA4IfrPhJeWuVEMduyxfOsEeUjI1BWe9_8DzdPZWOVdSo4FJ9m6XXVQsiQtyuhbWG4Mpd0-UzVQ-W-dpKEJ8TgAG9oYDHfqtc59-1ZTSw5D0tbmsjWI2AgI6KPm7AyR8wc4g',
  },
  {
    label: 'سلامتك',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCGVZoXhMfBe17Edfr5quxOg7iHmp9u4eAAMS01uWbEtTI8rt3nPkVksjcyDuLUq_lgm3flkXBOsuZBGpleISPKcYQAQi3VHug6ufRScoIVtDcG7rNjdfTSyerq1x3tHliGNRpDMmROzK-A-0mbL7pov1MRHy2Ej4hj35RFYxhxC6j2rmMcy_hOTE-yWcPiaJ8Neg00-wFf_YvTFsdXVcPHpunaKISPdyxuXPxa8qevdt180_Ir4tay',
  },
]

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    productService
      .getAll()
      .then(setProducts)
      .catch(() => setError('تعذر تحميل البوكيهات، تأكد إن السيرفر شغال.'))
      .finally(() => setLoading(false))
  }, [])

  const featured = products.slice(0, 2)

  return (
    <div className="antialiased pb-[80px] font-body-md">
      <TopAppBar variant="menu" />

      {/* Hero Section */}
      <section className="w-full px-margin-mobile py-lg">
        <div className="relative w-full h-[530px] rounded-xl overflow-hidden mb-md">
          <img
            className="absolute inset-0 w-full h-full object-cover"
            alt="باقة ورد فاخرة بألوان الوردي والكريمي"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0OkPYCEcos2dMHRDXVacvTMFkvKb1npsZ3IKxhU-FpKSuujh_Bhm4j2RNsBd8I6xskgy03cWQZCMzUaTMS5TmJzF2LjpOZ6xN5PrshcdokMjZdJvdLhQbLUCC174zkUGrxjH0OyEKQkbmuUza1tAzvSTPJYRXB1BAiX9o9yfbA-RSXvSEQPyEerRzrEjsXzwQwSyA2ZiIidSa4RTohj7GYBHaaTt1yKjfOnwvKyz7T4RkRINSm39S"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-on-background/60 to-transparent" />
          <div className="absolute bottom-0 left-0 w-full p-sm flex flex-col justify-end text-on-primary">
            <h1 className="font-display-lg-mobile text-display-lg-mobile mb-xs drop-shadow-md">
              خلّي مناسبتك أجمل ببوكيه من القلب
            </h1>
            <p className="font-body-md text-body-md mb-md drop-shadow-sm max-w-[80%]">
              توصيل أونلاين لأرقى باقات الورد، مصممة بعناية لتناسب كل لحظاتك السعيدة.
            </p>
            <div className="flex items-center gap-sm">
              <Link
                to="/products"
                className="bg-primary text-on-primary font-label-sm text-label-sm py-3 px-6 rounded-full w-max hover:bg-primary/90 transition-colors shadow-sm"
              >
                تصفح البوكيهات
              </Link>
              <Link
                to="/login"
                className="bg-surface/90 text-primary font-label-sm text-label-sm py-3 px-6 rounded-full w-max hover:bg-surface transition-colors shadow-sm"
              >
                حسابي
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Bouquets */}
      <section className="w-full px-margin-mobile py-lg bg-surface-container-low">
        <h2 className="font-headline-md-mobile text-headline-md-mobile text-primary mb-md">باقات مميزة</h2>

        {loading && <p className="font-body-md text-body-md text-on-surface-variant">جاري التحميل...</p>}
        {error && <p className="font-body-md text-body-md text-error">{error}</p>}

        <div className="grid grid-cols-1 gap-md">
          {featured.map((p) => (
            <div
              key={p.id}
              className="bg-surface rounded-xl overflow-hidden shadow-[0px_4px_20px_rgba(45,52,54,0.04)] hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="relative h-64 w-full">
                <img className="w-full h-full object-cover" alt={p.name} src={p.imageUrl} />
                {p.category && (
                  <div className="absolute top-sm right-sm bg-[#F2D7D9] text-[#D4A5A5] font-label-sm text-label-sm px-3 py-1 rounded-full">
                    {p.category}
                  </div>
                )}
              </div>
              <div className="p-md">
                <h3 className="font-title-lg text-title-lg text-on-surface mb-xs">{p.name}</h3>
                <p className="font-body-md text-body-md text-primary font-semibold mb-sm">{formatPrice(p.price)}</p>
                <Link
                  to={`/products/${p.id}`}
                  className="block text-center w-full bg-transparent border-1.5 border-secondary text-secondary font-label-sm text-label-sm py-2 rounded-full hover:bg-secondary hover:text-on-secondary transition-colors"
                >
                  اطلب الآن
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shop by Occasion */}
      <section className="w-full px-margin-mobile py-lg">
        <h2 className="font-headline-md-mobile text-headline-md-mobile text-primary mb-md">تسوق حسب المناسبة</h2>
        <div className="flex overflow-x-auto gap-sm pb-sm -mx-margin-mobile px-margin-mobile snap-x scrollbar-hide">
          {occasions.map((occ) => (
            <Link
              key={occ.label}
              to={`/products?category=${encodeURIComponent(occ.label)}`}
              className="flex flex-col items-center min-w-[100px] snap-center"
            >
              <div className="w-20 h-20 rounded-full overflow-hidden shadow-sm mb-xs border-2 border-surface-container-high">
                <img className="w-full h-full object-cover" alt={occ.label} src={occ.image} />
              </div>
              <span className="font-label-sm text-label-sm text-on-surface-variant">{occ.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <BottomNav active="home" />
    </div>
  )
}
