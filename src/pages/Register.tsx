import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'

function Register() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Register:', { email, password, rememberMe })
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="w-full max-w-[1512px] h-[982px] flex items-center gap-8">
        {/* Banner */}
        <div className="w-[826px] h-[932px] bg-[#12126a] rounded-[24px] flex items-end p-[60px]">
          <h1 className="text-white text-[60px] font-bold leading-[72px] tracking-[-1.2px] font-[Roboto]">
            Register Page
          </h1>
        </div>

        {/* Form Container */}
        <div className="flex flex-col gap-[24px] w-[403px]">
          {/* Header */}
          <div className="flex flex-col gap-[16px]">
            <div className="flex flex-row items-end w-[158px] h-[31px]">
              <span className="text-[#1F3F5D] text-[24.67px] font-normal font-['Russo_One'] leading-[30.83px]">
                DASHBOARD
              </span>
            </div>
            <h2 className="text-[#2B313B] text-[32px] font-semibold font-[Roboto] leading-[37.5px]">
              Sign In
            </h2>
            <p className="text-[#7A879F] text-[16px] font-normal font-[Roboto] leading-[18.75px]">
              Fill your credentials to continue
            </p>
          </div>

          {/* Divider */}
          <div className="w-full h-[1px] border-t border-[#DEE1E7]" />

          {/* Form */}
          <form onSubmit={handleRegister} className="flex flex-col gap-[16px]">
            {/* Email Input */}
            <div className="flex flex-col gap-[4px]">
              <Label htmlFor="email" className="text-[14px] text-[#2B313B] flex items-center gap-[2px]">
                Email <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7A879F]" />
                <Input
                  id="email"
                  type="email"
                  placeholder="something@mail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-[50px] border-[#DEE1E7] rounded-[8px] text-[14px] placeholder:text-[#7A879F]"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="flex flex-col gap-[4px]">
              <Label htmlFor="password" className="text-[14px] text-[#2B313B] flex items-center gap-[2px]">
                Password <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7A879F]" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10 h-[50px] border-[#DEE1E7] rounded-[8px] text-[14px] placeholder:text-[#7A879F]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7A879F] hover:text-[#2B313B]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-[13px]">
              <Checkbox
                id="remember"
                checked={rememberMe}
                onCheckedChange={(checked) => setRememberMe(checked as boolean)}
              />
              <Label htmlFor="remember" className="text-[14px] text-[#2B313B] cursor-pointer">
                Remember me
              </Label>
            </div>

            {/* Sign In Button */}
            <Button
              type="submit"
              className="h-[48px] bg-[#12126a] hover:bg-[#12126a]/90 text-white rounded-[8px] text-[14px] font-medium flex items-center justify-between px-4"
            >
              <span className="w-5" />
              <span>Sign In</span>
              <ChevronRight className="h-4 w-4" />
            </Button>

            {/* Forgot Password */}
            <Button
              type="button"
              variant="ghost"
              className="h-[48px] text-[#2B313B] hover:bg-gray-100 rounded-[8px] text-[14px] font-medium flex items-center justify-between px-4 border border-[#DEE1E7]"
            >
              <span className="w-5" />
              <span>Forgot Password</span>
              <ChevronRight className="h-4 w-4" />
            </Button>

            {/* Create Account Link */}
            <p className="text-center text-[14px] text-[#7A879F]">
              Don't have an account?{' '}
              <Link to="/register" className="text-[#12126a] font-medium hover:underline">
                Create Account
              </Link>
            </p>
          </form>

          {/* Divider with Text */}
          <div className="flex items-center gap-[24px] my-[8px]">
            <div className="flex-1 h-[1px] bg-[#DEE1E7]" />
            <span className="text-[14px] text-[#7A879F]">Or</span>
            <div className="flex-1 h-[1px] bg-[#DEE1E7]" />
          </div>

          {/* Social Login */}
          <div className="flex flex-col gap-[16px]">
            {/* Google Button */}
            <Button
              type="button"
              variant="outline"
              className="h-[48px] border-[#DEE1E7] hover:bg-gray-50 rounded-[8px] text-[14px] font-medium flex items-center justify-between px-4"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span>Continue with Google</span>
              <span className="w-5" />
            </Button>

            {/* Microsoft Button */}
            <Button
              type="button"
              variant="outline"
              className="h-[48px] border-[#DEE1E7] hover:bg-gray-50 rounded-[8px] text-[14px] font-medium flex items-center justify-between px-4"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path fill="#F25022" d="M1 1h10v10H1z" />
                <path fill="#00A4EF" d="M1 13h10v10H1z" />
                <path fill="#7FBA00" d="M13 1h10v10H13z" />
                <path fill="#FFB900" d="M13 13h10v10H13z" />
              </svg>
              <span>Continue with Microsoft</span>
              <span className="w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
