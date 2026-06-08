import { supabase } from "../supabaseClient"
import { useEffect, useState } from "react"
import { Navigate } from "react-router-dom"

export default function AdminPage() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)

      if (user) {
        const { data } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .single()

        if (data?.role === "admin") {
          setIsAdmin(true)
        }
      }
      setLoading(false)
    }
    checkUser()
  }, [])

  if (loading) return <p>Loading...</p>
  if (!user) return <Navigate to="/login" />
  if (!isAdmin) return <Navigate to="/" />

  return (
    <div className="p-10 text-white">
      <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>
      <p>Vetëm adminat mund ta shohin këtë faqe.</p>
    </div>
  )
}
