import type { TextFieldSingleValidation } from 'payload'

export const validateHttpUrl: TextFieldSingleValidation = (value) => {
  if (!value) return true
  try {
    const url = new URL(value)
    if (url.protocol === 'http:' || url.protocol === 'https:') return true
  } catch {
    // URL invalide
  }
  return 'Veuillez saisir une URL valide commençant par http:// ou https://'
}
