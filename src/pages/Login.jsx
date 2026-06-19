import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState('admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      // Route based on role selected
      if (role === 'teacher') {
        navigate('/teacher');
      } else if (role === 'parent') {
        navigate('/parent');
      } else if (role === 'student') {
        navigate('/profile');
      } else {
        navigate('/dashboard'); // Admin default
      }
    }, 1500);
  };

  return (
    <main className="flex min-h-screen w-full bg-background text-on-surface">
      {/* Left Side: Hero / Branding */}
      <section className="hidden lg:flex w-1/2 bg-primary relative overflow-hidden flex-col justify-between p-xl">
        <div className="absolute inset-0 z-0 opacity-40"></div>
        {/* Header Branding */}
        <div className="relative z-10 flex items-center gap-sm">
          <div className="w-10 h-10 bg-primary-fixed rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-primary font-bold">school</span>
          </div>
          <h1 className="font-headline-md text-headline-md text-surface-container-lowest font-bold tracking-tight">EduCore ERP</h1>
        </div>
        {/* Hero Content */}
        <div className="relative z-10 max-w-lg">
          <h2 className="font-display-lg text-display-lg text-surface-container-lowest mb-lg">
            Empowering the next generation of academic excellence.
          </h2>
          <p className="font-body-md text-body-md text-primary-fixed-dim leading-relaxed mb-xl opacity-90">
            A unified platform for students, parents, teachers, and administrators to collaborate seamlessly and drive better educational outcomes.
          </p>
          {/* Testimonial / Social Proof Card */}
          <div className="glass-panel p-lg rounded-xl flex items-start gap-md">
            <div className="shrink-0">
              <img 
                className="w-12 h-12 rounded-full border-2 border-primary-fixed object-cover" 
                alt="Principal Portrait" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKLV2YZr7BNkYAP_8d-tWb_S8YilXiLxzhBMfy0z0lwnrFSS-IMbQFlud9v202amloMRonsQNePP9j30E0jm9Z27UH2uxOwrpU8w7EVohnOGfPuQ5ibct8_Y1rGen1dVIkAXYuZvgxj4mR9wnByFhn-51taHiPRH_iMhQgHo2cgcejVqSKTSNsneOS78B_zpaMlePoBGwYHFTmml9MfVbjNx6GVQOYQ92OndFdJBgpIC8_h7EBceHuTjU68klBBC5VakkGFwmZm1I"
              />
            </div>
            <div>
              <p className="font-body-sm text-body-sm text-surface-container-lowest italic mb-xs">
                "Since implementing EduCore, our administrative efficiency has increased by 40%, allowing us to focus more on student development."
              </p>
              <p className="font-label-caps text-label-caps text-primary-fixed uppercase">Dr. Helena Vance, Principal</p>
            </div>
          </div>
        </div>
        {/* Footer Stats */}
        <div className="relative z-10 flex gap-xl pt-lg border-t border-white/10">
          <div>
            <p className="font-headline-md text-headline-md text-surface-container-lowest font-bold">50k+</p>
            <p className="font-label-caps text-label-caps text-primary-fixed">Students</p>
          </div>
          <div>
            <p className="font-headline-md text-headline-md text-surface-container-lowest font-bold">200+</p>
            <p className="font-label-caps text-label-caps text-primary-fixed">Institutions</p>
          </div>
          <div>
            <p className="font-headline-md text-headline-md text-surface-container-lowest font-bold">99.9%</p>
            <p className="font-label-caps text-label-caps text-primary-fixed">Uptime</p>
          </div>
        </div>
      </section>

      {/* Right Side: Login Form */}
      <section className="w-full lg:w-1/2 flex items-center justify-center p-md sm:p-xl bg-surface">
        <div className="w-full max-w-md">
          {/* Mobile Branding */}
          <div className="lg:hidden flex items-center gap-sm mb-xl">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-surface-container-lowest">school</span>
            </div>
            <h1 className="font-headline-md text-headline-md text-primary font-bold">EduCore</h1>
          </div>
          <div className="mb-xl">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-xs font-bold">Welcome back</h2>
            <p className="font-body-md text-body-md text-secondary">Please enter your details to sign in to your account.</p>
          </div>

          {/* Role Selector */}
          <div className="mb-xl">
            <label className="font-label-caps text-label-caps text-secondary uppercase mb-md block">Select Your Role</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-sm">
              {[
                { id: 'admin', label: 'Admin', icon: 'admin_panel_settings' },
                { id: 'teacher', label: 'Teacher', icon: 'history_edu' },
                { id: 'parent', label: 'Parent', icon: 'family_restroom' },
                { id: 'student', label: 'Student', icon: 'school' }
              ].map((r) => (
                <div key={r.id} className="role-card">
                  <button
                    type="button"
                    onClick={() => setRole(r.id)}
                    className={`w-full flex flex-col items-center justify-center p-md border rounded-xl cursor-pointer hover:bg-surface-container transition-all active:scale-95 ${
                      role === r.id 
                        ? 'border-primary bg-surface-container ring-1 ring-primary shadow-sm' 
                        : 'border-outline-variant bg-transparent'
                    }`}
                  >
                    <span className="material-symbols-outlined text-primary mb-xs">{r.icon}</span>
                    <span className="font-label-caps text-label-caps text-on-surface">{r.label}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Login Form */}
          <form className="space-y-lg" onSubmit={handleSubmit}>
            <div>
              <label className="font-label-caps text-label-caps text-secondary uppercase mb-xs block" htmlFor="email">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-md flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-secondary text-[20px]">mail</span>
                </div>
                <input 
                  className="w-full pl-xl pr-md py-3 bg-surface-container-lowest border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-body-md text-on-surface" 
                  id="email" 
                  name="email" 
                  placeholder="name@school.edu" 
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-xs">
                <label className="font-label-caps text-label-caps text-secondary uppercase block" htmlFor="password">Password</label>
                <a className="font-label-caps text-label-caps text-primary hover:underline" href="#">Forgot password?</a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-md flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-secondary text-[20px]">lock</span>
                </div>
                <input 
                  className="w-full pl-xl pr-md py-3 bg-surface-container-lowest border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-body-md text-on-surface" 
                  id="password" 
                  name="password" 
                  placeholder="••••••••" 
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button 
                  className="absolute inset-y-0 right-0 pr-md flex items-center text-secondary hover:text-primary" 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>
            <div className="flex items-center">
              <input 
                className="w-4 h-4 text-primary bg-surface-container-lowest border-outline-variant rounded focus:ring-primary cursor-pointer" 
                id="remember" 
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <label className="ml-sm font-body-sm text-body-sm text-secondary select-none cursor-pointer" htmlFor="remember">Keep me signed in for 30 days</label>
            </div>
            <button 
              className="w-full bg-primary text-surface-container-lowest py-3 rounded-lg font-title-sm text-title-sm hover:bg-primary-container transition-all active:scale-[0.98] shadow-md flex justify-center items-center gap-2" 
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2003/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Authenticating...
                </>
              ) : (
                'Sign In to Portal'
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-xl text-center">
            <p className="font-body-sm text-body-sm text-secondary">
              Don't have access? <a className="text-primary font-bold hover:underline" href="#">Contact Administrator</a>
            </p>
            <div className="mt-lg pt-lg border-t border-surface-container flex justify-center gap-xl">
              <a className="font-label-caps text-label-caps text-secondary hover:text-primary transition-colors" href="#">Privacy Policy</a>
              <a className="font-label-caps text-label-caps text-secondary hover:text-primary transition-colors" href="#">Support Center</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
