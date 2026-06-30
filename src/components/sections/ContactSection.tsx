import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { profile, socialLinks } from '../../data/profile'
import {
  sendContactEmail,
  type ContactPayload,
} from '../../services/emailService'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { MotionSection } from '../ui/MotionSection'
import { SectionHeading } from '../ui/SectionHeading'

interface ContactFormValues extends ContactPayload {
  company: string
}

type FormStatus = 'idle' | 'success' | 'error' | 'spam'

export function ContactSection() {
  const { t } = useTranslation()
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState<string>('')
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm<ContactFormValues>({
    defaultValues: {
      company: '',
      email: '',
      message: '',
      name: '',
      subject: '',
    },
  })

  async function onSubmit(values: ContactFormValues) {
    setStatus('idle')
    setErrorMessage('')

    if (values.company) {
      setStatus('spam')
      return
    }

    try {
      await sendContactEmail(values)
      setStatus('success')
      reset()
    } catch (err) {
      // Log the original error to help diagnose EmailJS / network issues
      // eslint-disable-next-line no-console
      console.error('sendContactEmail error:', err)
      
      // Extract error message for display
      let errorMsg = t('contact.form.error')
      if (err instanceof Error) {
        errorMsg = err.message
      } else if (typeof err === 'object' && err !== null) {
        // Try to extract message from EmailJS error object
        if ('text' in err) {
          errorMsg = String((err as any).text)
        } else if ('message' in err) {
          errorMsg = String((err as any).message)
        } else {
          errorMsg = JSON.stringify(err)
        }
      } else if (typeof err === 'string') {
        errorMsg = err
      }
      
      setErrorMessage(errorMsg)
      setStatus('error')
    }
  }

  const statusMessage =
    status === 'success'
      ? t('contact.form.success')
      : status === 'spam'
        ? t('contact.form.spam')
        : status === 'error'
          ? errorMessage || t('contact.form.error')
          : ''

  return (
    <MotionSection className="container py-16" id="contact">
      <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
        <div>
          <SectionHeading
            eyebrow={t('sections.contact.eyebrow')}
            title={t('sections.contact.title')}
            description={t('sections.contact.description')}
          />
          <div className="mt-8 space-y-3">
            <a
              aria-label={`Enviar correo a ${profile.email}`}
              className="focus-ring inline-flex items-center gap-3 rounded-md border border-border/70 bg-surface/60 px-4 py-3 text-sm font-medium text-foreground backdrop-blur transition-colors duration-300 hover:text-primary"
              href={`mailto:${profile.email}`}
              title={`Enviar correo a ${profile.email}`}
            >
              <Icon className="size-5" name="mail" />
              {profile.email}
            </a>
            <a
              aria-label={`Llamar al ${profile.phone}`}
              className="focus-ring inline-flex items-center gap-3 rounded-md border border-border/70 bg-surface/60 px-4 py-3 text-sm font-medium text-foreground backdrop-blur transition-colors duration-300 hover:text-primary"
              href="tel:+50662056539"
              title={`Llamar al ${profile.phone}`}
            >
              <Icon className="size-5" name="phone" />
              {profile.phone}
            </a>
            <p className="inline-flex items-center gap-3 rounded-md border border-border/70 bg-surface/60 px-4 py-3 text-sm font-medium text-foreground backdrop-blur">
              <Icon className="size-5" name="mapPin" />
              {t(profile.locationKey)}
            </p>
            <div className="flex flex-wrap gap-3">
              {socialLinks
                .filter((link) => link.href.startsWith('http'))
                .map((link) => (
                  <a
                    aria-label={`Abrir ${link.label}`}
                    className="focus-ring inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors duration-300 hover:text-primary"
                    href={link.href}
                    key={link.label}
                    rel="noreferrer"
                    target="_blank"
                    title={`Abrir ${link.label}`}
                  >
                    <Icon className="size-4" name={link.icon} />
                    {link.label}
                  </a>
                ))}
            </div>
            <div className="glass-panel mt-8 rounded-lg p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
                {t('sections.objective.eyebrow')}
              </p>
              <p className="mt-3 leading-7 text-muted">
                {t('sections.objective.description')}
              </p>
              <p className="mt-5 text-lg font-semibold leading-8 text-foreground">
                "{t('sections.objective.quote')}"
              </p>
            </div>
          </div>
        </div>

        <form
          className="glass-panel grid gap-4 rounded-lg p-6 sm:p-8"
          onSubmit={(event) => void handleSubmit(onSubmit)(event)}
        >
          <input
            aria-hidden="true"
            className="hidden"
            tabIndex={-1}
            type="text"
            {...register('company')}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium text-foreground">
              {t('contact.form.name')}
              <input
                aria-label={t('contact.form.name')}
                className="focus-ring min-h-12 rounded-md border border-border/80 bg-surface/70 px-4 text-foreground"
                {...register('name', {
                  required: t('contact.form.required'),
                })}
              />
              {errors.name ? (
                <span className="text-xs text-danger">
                  {errors.name.message}
                </span>
              ) : null}
            </label>

            <label className="grid gap-2 text-sm font-medium text-foreground">
              {t('contact.form.email')}
              <input
                aria-label={t('contact.form.email')}
                className="focus-ring min-h-12 rounded-md border border-border/80 bg-surface/70 px-4 text-foreground"
                type="email"
                {...register('email', {
                  pattern: {
                    message: t('contact.form.invalidEmail'),
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  },
                  required: t('contact.form.required'),
                })}
              />
              {errors.email ? (
                <span className="text-xs text-danger">
                  {errors.email.message}
                </span>
              ) : null}
            </label>
          </div>

          <label className="grid gap-2 text-sm font-medium text-foreground">
            {t('contact.form.subject')}
            <input
              aria-label={t('contact.form.subject')}
              className="focus-ring min-h-12 rounded-md border border-border/80 bg-surface/70 px-4 text-foreground"
              {...register('subject', {
                required: t('contact.form.required'),
              })}
            />
            {errors.subject ? (
              <span className="text-xs text-danger">
                {errors.subject.message}
              </span>
            ) : null}
          </label>

          <label className="grid gap-2 text-sm font-medium text-foreground">
            {t('contact.form.message')}
            <textarea
              aria-label={t('contact.form.message')}
              className="focus-ring min-h-36 resize-y rounded-md border border-border/80 bg-surface/70 px-4 py-3 text-foreground"
              {...register('message', {
                minLength: {
                  message: t('contact.form.minMessage'),
                  value: 20,
                },
                required: t('contact.form.required'),
              })}
            />
            {errors.message ? (
              <span className="text-xs text-danger">
                {errors.message.message}
              </span>
            ) : null}
          </label>

          {statusMessage ? (
            <p
              className={
                status === 'success'
                  ? 'text-sm font-medium text-success'
                  : 'text-sm font-medium text-danger'
              }
            >
              {statusMessage}
            </p>
          ) : null}

          <Button
            aria-label={isSubmitting ? t('contact.form.sending') : t('contact.form.send')}
            className="ml-auto min-h-10 px-5"
            disabled={isSubmitting}
            title={isSubmitting ? t('contact.form.sending') : t('contact.form.send')}
            type="submit"
          >
            <Icon className="size-4" name="send" />
            {isSubmitting ? t('contact.form.sending') : t('contact.form.send')}
          </Button>
        </form>
      </div>
    </MotionSection>
  )
}
