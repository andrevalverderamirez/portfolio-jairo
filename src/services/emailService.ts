import emailjs from '@emailjs/browser'
import { emailConfig } from '../config/email'

export interface ContactPayload {
  name: string
  email: string
  subject: string
  message: string
}

export async function sendContactEmail(payload: ContactPayload) {
  if (
    !emailConfig.serviceId ||
    !emailConfig.templateId ||
    !emailConfig.publicKey
  ) {
    throw new Error('EmailJS is not configured')
  }

  const templateParams = {
    from_name: payload.name,
    from_email: payload.email,
    subject: payload.subject,
    message: payload.message,
  }

  try {
    // Send email using EmailJS with publicKey passed directly
    const response = await emailjs.send(
      emailConfig.serviceId,
      emailConfig.templateId,
      templateParams,
      emailConfig.publicKey,
    )
    return response
  } catch (error) {
    // Re-throw with better error message from EmailJS
    if (error instanceof Error) {
      throw error
    } else if (typeof error === 'object' && error !== null && 'text' in error) {
      throw new Error((error as any).text)
    } else if (typeof error === 'string') {
      throw new Error(error)
    } else {
      throw new Error('Error desconocido al enviar correo')
    }
  }
}
