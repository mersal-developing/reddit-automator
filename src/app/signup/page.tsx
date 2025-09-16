import { SignupForm } from '@/components/auth/signup-form'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/50 p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold">RedditGrowth</h1>
          <p className="text-muted-foreground mt-2">
            Create your account and start growing your Reddit presence today.
          </p>
        </div>

        <SignupForm />

        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Already have an account?{' '}
            <Button variant="link" className="p-0 h-auto font-normal" asChild>
              <Link href="/login">Sign in here</Link>
            </Button>
          </p>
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