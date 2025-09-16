import { LoginForm } from '@/components/auth/login-form'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/50 p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold">RedditGrowth</h1>
          <p className="text-muted-foreground mt-2">
            Welcome back! Sign in to continue growing your Reddit presence.
          </p>
        </div>

        <LoginForm />

        <div className="text-center space-y-2">
          <p className="text-sm text-muted-foreground">
            Don't have an account?{' '}
            <Button variant="link" className="p-0 h-auto font-normal" asChild>
              <Link href="/signup">Sign up here</Link>
            </Button>
          </p>
          <Button variant="link" className="p-0 h-auto font-normal text-xs" asChild>
            <Link href="/forgot-password">Forgot your password?</Link>
          </Button>
        </div>

        <div className="text-center">
          <Button variant="ghost" asChild>
            <Link href="/">← Back to Home</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}