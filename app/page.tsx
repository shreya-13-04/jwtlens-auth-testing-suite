'use client'

import { useAuth, UserButton, SignInButton } from "@clerk/nextjs"
import { useState } from "react"

export default function TokenGeneratorUI() {
  const { userId, getToken } = useAuth()

  const [token, setToken] = useState("")

  const handleGenerateToken = async () => {
    const generatedToken = await getToken()

    if (generatedToken) {
      setToken(generatedToken)
    }
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(token)
    alert("Token copied")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-950 via-sky-900 to-cyan-900 flex items-center justify-center p-6 text-white">
      <div className="w-full max-w-5xl rounded-3xl border border-sky-400/20 bg-sky-950/70 backdrop-blur-xl shadow-2xl overflow-hidden">

        <div className="flex items-center justify-between px-8 py-6 border-b border-sky-400/10">
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
              🔑 JWTLens
            </h1>

            <p className="text-sky-200 mt-2 text-sm">
              JWT Inspection & Backend Auth Testing Suite
            </p>
          </div>

          <div>
            {!userId ? (
              <SignInButton />
            ) : (
              <div className="flex items-center gap-3 bg-sky-500/10 border border-sky-400/20 px-4 py-2 rounded-full">
                <div className="h-3 w-3 rounded-full bg-green-400 animate-pulse" />
                <span className="text-sky-100 font-medium">
                  Logged In
                </span>

                <UserButton />
              </div>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 p-8">

          <div className="space-y-6">

            <div className="bg-sky-900/40 border border-sky-400/10 rounded-2xl p-6 shadow-lg">

              <div className="flex items-center gap-4 mb-6">
                <div className="h-14 w-14 rounded-2xl bg-sky-500 flex items-center justify-center text-2xl">
                  🔐
                </div>

                <div>
                  <h2 className="text-2xl font-semibold">
                    Session Token
                  </h2>

                  <p className="text-sky-200 text-sm mt-1">
                    Generate Clerk JWT tokens
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">

                <button
                  onClick={handleGenerateToken}
                  className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 transition-all font-semibold"
                >
                  Generate Token
                </button>

                <button
                  onClick={handleCopy}
                  className="px-6 py-3 rounded-xl border border-sky-400/20 bg-sky-800/40"
                >
                  Copy Token
                </button>

              </div>
            </div>

            <div className="bg-sky-900/30 border border-sky-400/10 rounded-2xl p-6">

              <h3 className="text-lg font-semibold mb-4 text-sky-100">
                API Usage
              </h3>

              <div className="bg-black/40 rounded-xl p-4 border border-sky-400/10 overflow-x-auto">

                <pre className="text-sm text-sky-200 whitespace-pre-wrap">
{`Authorization: Bearer <token>`}
                </pre>

              </div>
            </div>
          </div>

          <div className="bg-sky-950/80 border border-sky-400/10 rounded-2xl p-6 flex flex-col">

            <div className="flex items-center justify-between mb-4">

              <h3 className="text-xl font-semibold text-sky-100">
                Generated JWT
              </h3>

              <div className="px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/20 text-xs text-sky-100">
                RS256
              </div>

            </div>

            <div className="flex-1 rounded-2xl bg-black/40 border border-sky-400/10 p-5 overflow-auto">

              <p className="text-sm leading-7 text-sky-200 break-all font-mono">
                {token || "Click Generate Token"}
              </p>

            </div>

            <div className="mt-5 flex items-center justify-between text-sm text-sky-200">
              <span>Generated successfully</span>
              <span>Valid for 60 seconds</span>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
