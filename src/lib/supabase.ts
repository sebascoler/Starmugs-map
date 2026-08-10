import { createClient } from '@supabase/supabase-js'

// Clave publishable: es segura de exponer en el cliente (RLS protege los datos).
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL ?? '__SUPABASE_URL__'
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_KEY ?? '__SUPABASE_KEY__'

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)

// El login acepta "Vero" (o cualquier alias sin @) y lo mapea a su email.
export function resolveEmail(input: string): string {
  const trimmed = input.trim()
  if (trimmed.includes('@')) return trimmed.toLowerCase()
  return `${trimmed.toLowerCase()}@starmugs.app`
}
