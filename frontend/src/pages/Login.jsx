import { LoginForm } from '@/components/login-form';
import { Workflow } from 'lucide-react';
import React from 'react'

function Login() {
  return (
    <div className="relative flex min-h-screen w-full flex-col
        items-center justify-center gap-8 overflow-hidden
        bg-radial-[at_50%_20%] from-zinc-800 via-slate-950 to-black
        px-4 py-12 text-white">

        <div className="flex flex-col items-center gap-3">
        <div className="flex items-center justify-center rounded-xl bg-white p-3 text-zinc-900 shadow-lg">
            <Workflow size={26} />
        </div>

        <p className="text-xl font-semibold tracking-tight">
            Automate A!
        </p>
        </div>

        <div className="w-full max-w-md">
            <LoginForm />
        </div>

    </div>
    );
}

export default Login;