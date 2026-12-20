
import { cn } from "@/lib/utils"
import {FcGoogle} from 'react-icons/fc'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldGroup,
} from "@/components/ui/field"
import { signInWithPopup } from "firebase/auth"
import { auth, googleProvider } from "@/firebase"
import { login } from "../../features/auth.js"
import { useDispatch } from "react-redux"
import { setUserData } from "@/redux/userSlice.js"


export function LoginForm({ className, ...props }) {
  const dispatch = useDispatch();
  
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth,googleProvider);
      const token = await result.user.getIdToken();
      
      const data = await login(token);
      console.log(data)
      dispatch(setUserData(data))
    } catch (error) {
      console.log(error) 
    } 
  }

  return (
    <div className={cn("flex flex-col gap-6 w-full", className)} {...props}>
      <Card className="w-full bg-slate-900">
        <CardHeader className="text-center">
          <CardTitle className="text-xl">
            Welcome!
          </CardTitle>

          <CardDescription >
            Login to continue with Automate AI
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form>
            <FieldGroup>
              <Field>
                <Button
                  onClick={handleGoogleLogin}
                  variant="outline"
                  type="button"
                  className="w-full bg-white text-zinc-900 border border-white
                  hover:bg-white hover:text-zinc-900
                  hover:shadow-[0_0_20px_rgba(255,255,255,0.35)]
                  hover:shadow-white/30
                  transition-all duration-300 ease-in-out"
                >
                  <FcGoogle className="size-6"/>
                  Login with Google
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>

      <p className="text-muted-foreground px-6 text-center text-xs">
        By continuing, you agree to our{" "}
        <a href="#" className="underline underline-offset-4 hover:text-primary">
          Terms of Service
        </a>{" "}
        and{" "}
        <a href="#" className="underline underline-offset-4 hover:text-primary">
          Privacy Policy
        </a>.
      </p>
    </div>
  )
}
