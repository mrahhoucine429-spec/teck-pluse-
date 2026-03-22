import { createClient } from '@/lib/supabase/server'

export default async function TestSupabase() {
  const supabase = await createClient()
  
  const { data: { session }, error } = await supabase.auth.getSession()

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Supabase Connection Test</h1>
      {error ? (
        <div className="bg-red-100 p-4 text-red-700 rounded">
          Error: {error.message}
        </div>
      ) : (
        <div className="bg-green-100 p-4 text-green-700 rounded">
          Connection successful! (Session: {session ? 'Active' : 'No active session'})
        </div>
      )}
      <div className="mt-4">
        <p>Project URL: {process.env.NEXT_PUBLIC_SUPABASE_URL}</p>
      </div>
    </div>
  )
}
