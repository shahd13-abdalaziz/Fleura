import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import TopAppBar from '../components/TopAppBar.jsx'
import { useCustomerAuth } from '../context/CustomerAuthContext.jsx'

export default function Register() {
  const navigate = useNavigate()
  const { register } = useCustomerAuth()

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      await register(name, phone, email || null, password)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'حصل خطأ أثناء إنشاء الحساب')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="bg-background min-h-screen flex flex-col">
      <TopAppBar variant="back" />
      <main className="flex-grow flex items-center justify-center p-margin-mobile">
        <div className="w-full max-w-md bg-surface-container-lowest rounded-xl shadow-[0px_12px_40px_rgba(123,84,85,0.08)] p-8 flex flex-col items-center">
          <span className="material-symbols-outlined text-primary text-6xl mb-6" style={{ fontVariationSettings: "'FILL' 1" }}>
            local_florist
          </span>
          <h1 className="font-headline-md-mobile text-headline-md-mobile text-on-surface mb-8 text-center">
            إنشاء حساب جديد
          </h1>

          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6">
            {error && <p className="font-body-md text-body-md text-error text-center">{error}</p>}

            <input
              type="text"
              placeholder="الاسم بالكامل"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="block w-full bg-[#FDF8F8] border border-[#F2D7D9] rounded-lg py-3 px-4 text-on-surface focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-body-md text-body-md transition-colors"
            />
            <input
              type="tel"
              dir="ltr"
              placeholder="رقم الموبايل"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="block w-full bg-[#FDF8F8] border border-[#F2D7D9] rounded-lg py-3 px-4 text-on-surface text-right focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-body-md text-body-md transition-colors"
            />
            <input
              type="email"
              dir="ltr"
              placeholder="البريد الإلكتروني (اختياري)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="block w-full bg-[#FDF8F8] border border-[#F2D7D9] rounded-lg py-3 px-4 text-on-surface text-right focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-body-md text-body-md transition-colors"
            />
            <input
              type="password"
              placeholder="كلمة المرور"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="block w-full bg-[#FDF8F8] border border-[#F2D7D9] rounded-lg py-3 px-4 text-on-surface focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-body-md text-body-md transition-colors"
            />

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 w-full flex justify-center py-4 px-4 rounded-full font-label-sm text-label-sm text-on-primary bg-primary hover:bg-primary/90 transition-all duration-300 active:scale-95 disabled:opacity-60"
            >
              {submitting ? 'جاري الإنشاء...' : 'إنشاء الحساب'}
            </button>
          </form>

          <p className="font-body-md text-body-md text-on-surface-variant mt-6">
            عندك حساب بالفعل؟{' '}
            <Link to="/login" className="text-primary hover:underline">
              سجّل دخولك
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
