import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

export default function AdminLogin() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      await login(username, password)
      navigate('/admin')
    } catch {
      setError('اسم المستخدم أو كلمة المرور غير صحيحة')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="bg-background min-h-screen flex items-center justify-center p-margin-mobile">
      <main className="w-full max-w-md mx-auto">
        <div className="bg-surface-container-lowest rounded-xl shadow-[0px_12px_40px_rgba(123,84,85,0.08)] p-8 flex flex-col items-center">
          {/* Logo area */}
          <div className="mb-6 flex flex-col items-center justify-center">
            <span
              className="material-symbols-outlined text-primary text-6xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              local_florist
            </span>
          </div>

          <h1 className="font-headline-md-mobile text-headline-md-mobile text-on-surface mb-8 text-center">
            تسجيل دخول الإدارة
          </h1>

          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6">
            {error && <p className="font-body-md text-body-md text-error text-center">{error}</p>}

            <div>
              <label className="sr-only" htmlFor="username">اسم المستخدم</label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-on-surface-variant">person</span>
                </div>
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="اسم المستخدم"
                  className="block w-full bg-[#FDF8F8] border border-[#F2D7D9] rounded-lg py-3 pr-10 pl-3 text-on-surface focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-body-md text-body-md transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="sr-only" htmlFor="password">كلمة المرور</label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-on-surface-variant">lock</span>
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="كلمة المرور"
                  className="block w-full bg-[#FDF8F8] border border-[#F2D7D9] rounded-lg py-3 pr-10 pl-3 text-on-surface focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-body-md text-body-md transition-colors"
                />
              </div>
            </div>

            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 text-primary focus:ring-primary border-outline-variant rounded bg-[#FDF8F8] ml-2"
                />
                <label className="font-body-md text-body-md text-on-surface-variant block" htmlFor="remember-me">
                  تذكرني
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-4 w-full flex justify-center py-4 px-4 border border-transparent rounded-full shadow-sm font-label-sm text-label-sm text-on-primary bg-primary hover:bg-primary-fixed-dim hover:text-on-primary-fixed transition-all duration-300 transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-60"
            >
              {submitting ? 'جاري الدخول...' : 'تسجيل الدخول'}
            </button>
          </form>

          <div className="mt-8">
            <p className="font-label-sm text-label-sm text-on-surface-variant opacity-70">Al-Shrouk Boutique © 2024</p>
          </div>
        </div>
      </main>
    </div>
  )
}
