import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MessageSquare, Send } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/siteData';
import type { QuoteSubmission } from '../types';

const STORAGE_KEY = 'viza_quote_submissions';

interface QuoteFormProps {
  preselectedService?: string;
  rows?: number;
  messagePlaceholder?: string;
}

interface FormState {
  nombre: string;
  empresa: string;
  correo: string;
  telefono: string;
  servicio: string;
  mensaje: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

export function QuoteForm({
  preselectedService = '',
  rows = 4,
  messagePlaceholder = 'Describa brevemente el alcance del proyecto, ubicación o requerimiento en faena...',
}: QuoteFormProps) {
  const [form, setForm] = useState<FormState>({
    nombre: '',
    empresa: '',
    correo: '',
    telefono: '',
    servicio: preselectedService,
    mensaje: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<QuoteSubmission | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, servicio: preselectedService }));
    }
  }, [preselectedService]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.nombre.trim()) {
      next.nombre = 'Ingrese su nombre completo.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo.trim())) {
      next.correo = 'Ingrese un correo electrónico válido.';
    }
    const digits = form.telefono.replace(/\D/g, '');
    if (digits.length < 8) {
      next.telefono = 'Ingrese un teléfono de contacto válido.';
    }
    if (!form.servicio) {
      next.servicio = 'Seleccione un servicio de interés.';
    }
    if (form.mensaje.trim().length < 8) {
      next.mensaje = 'Describa brevemente su requerimiento (mínimo 8 caracteres).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedRecord(null);
      return;
    }

    const record: QuoteSubmission = {
      id: `VIZA-${String(Date.now()).slice(-6)}`,
      createdAt: new Date().toISOString(),
      nombre: form.nombre.trim(),
      empresa: form.empresa.trim(),
      correo: form.correo.trim(),
      telefono: form.telefono.trim(),
      servicio: form.servicio,
      mensaje: form.mensaje.trim(),
    };

    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing: QuoteSubmission[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 10)));
    } catch {
      // Ignore storage quota or privacy-mode restrictions
    }

    setErrors({});
    setSubmittedRecord(record);
    setForm({
      nombre: '',
      empresa: '',
      correo: '',
      telefono: '',
      servicio: '',
      mensaje: '',
    });
  };

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const whatsappSummaryHref = submittedRecord
    ? `${COMPANY_INFO.whatsappHref}?text=${encodeURIComponent(
        `Hola ${COMPANY_INFO.contactPerson}, envié una solicitud de cotización (${submittedRecord.id}).\nNombre: ${submittedRecord.nombre}${
          submittedRecord.empresa ? `\nEmpresa: ${submittedRecord.empresa}` : ''
        }\nServicio: ${submittedRecord.servicio}\nDetalle: ${submittedRecord.mensaje}`
      )}`
    : COMPANY_INFO.whatsappHref;

  const mailtoSummaryHref = submittedRecord
    ? `${COMPANY_INFO.emailHref}?subject=${encodeURIComponent(
        `Cotización ${submittedRecord.id} — ${submittedRecord.servicio}`
      )}&body=${encodeURIComponent(
        `Nombre: ${submittedRecord.nombre}\n${
          submittedRecord.empresa ? `Empresa: ${submittedRecord.empresa}\n` : ''
        }Correo: ${submittedRecord.correo}\nTeléfono: ${submittedRecord.telefono}\nServicio: ${
          submittedRecord.servicio
        }\n\nMensaje:\n${submittedRecord.mensaje}`
      )}`
    : COMPANY_INFO.emailHref;

  const inputBaseClass =
    'w-full rounded border bg-light-surface px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/80 focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors duration-150';

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-primary">Nombre</span>
          <input
            type="text"
            name="nombre"
            required
            value={form.nombre}
            onChange={(e) => updateField('nombre', e.target.value)}
            placeholder="Su nombre completo"
            aria-invalid={Boolean(errors.nombre)}
            className={`${inputBaseClass} ${
              errors.nombre ? 'border-light-error' : 'border-light-outline-variant'
            }`}
          />
          {errors.nombre && (
            <span className="font-body text-body-sm text-light-error">{errors.nombre}</span>
          )}
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-primary">Empresa</span>
          <input
            type="text"
            name="empresa"
            value={form.empresa}
            onChange={(e) => updateField('empresa', e.target.value)}
            placeholder="Nombre de su empresa o faena"
            className={`${inputBaseClass} border-light-outline-variant`}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-primary">Correo</span>
          <input
            type="email"
            name="correo"
            required
            inputMode="email"
            value={form.correo}
            onChange={(e) => updateField('correo', e.target.value)}
            placeholder="nombre@empresa.cl"
            aria-invalid={Boolean(errors.correo)}
            className={`${inputBaseClass} ${
              errors.correo ? 'border-light-error' : 'border-light-outline-variant'
            }`}
          />
          {errors.correo && (
            <span className="font-body text-body-sm text-light-error">{errors.correo}</span>
          )}
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-primary">Teléfono</span>
          <input
            type="tel"
            name="telefono"
            required
            inputMode="tel"
            value={form.telefono}
            onChange={(e) => updateField('telefono', e.target.value)}
            placeholder="+56 9 XXXX XXXX"
            aria-invalid={Boolean(errors.telefono)}
            className={`${inputBaseClass} tabular-nums ${
              errors.telefono ? 'border-light-error' : 'border-light-outline-variant'
            }`}
          />
          {errors.telefono && (
            <span className="font-body text-body-sm text-light-error">{errors.telefono}</span>
          )}
        </label>
      </div>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-md text-light-primary">Servicio de interés</span>
        <select
          name="servicio"
          required
          value={form.servicio}
          onChange={(e) => updateField('servicio', e.target.value)}
          aria-invalid={Boolean(errors.servicio)}
          className={`${inputBaseClass} ${
            errors.servicio ? 'border-light-error' : 'border-light-outline-variant'
          }`}
        >
          <option value="">Seleccione un servicio</option>
          {SERVICES.map((service) => (
            <option key={service.id} value={service.title}>
              {service.title}
            </option>
          ))}
        </select>
        {errors.servicio && (
          <span className="font-body text-body-sm text-light-error">{errors.servicio}</span>
        )}
      </label>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-md text-light-primary">Mensaje</span>
        <textarea
          name="mensaje"
          rows={rows}
          required
          value={form.mensaje}
          onChange={(e) => updateField('mensaje', e.target.value)}
          placeholder={messagePlaceholder}
          aria-invalid={Boolean(errors.mensaje)}
          className={`${inputBaseClass} ${
            errors.mensaje ? 'border-light-error' : 'border-light-outline-variant'
          }`}
        />
        {errors.mensaje && (
          <span className="font-body text-body-sm text-light-error">{errors.mensaje}</span>
        )}
      </label>

      <div className="pt-gutter-xs flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <button
          type="submit"
          className="cursor-pointer inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary transition-colors duration-150 ease-out"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>Enviar consulta</span>
        </button>

        {!submittedRecord && (
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Atención directa con {COMPANY_INFO.contactPerson}
          </span>
        )}
      </div>

      {submittedRecord && (
        <div
          role="status"
          className="mt-gutter-xs rounded-md border border-whatsapp-green/30 bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-sm"
        >
          <div className="flex items-start gap-gutter-sm">
            <CheckCircle2 className="w-5 h-5 text-whatsapp-green shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-0.5">
              <p className="font-label text-label-md text-light-primary">
                Consulta registrada ({submittedRecord.id}). Nuestro equipo responderá a la brevedad.
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {submittedRecord.servicio} · {submittedRecord.nombre}
                {submittedRecord.empresa ? ` · ${submittedRecord.empresa}` : ''}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md pl-7">
            <a
              href={whatsappSummaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs font-label text-label-md text-whatsapp-green hover:text-light-primary transition-colors duration-150"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>Enviar por WhatsApp</span>
            </a>
            <a
              href={mailtoSummaryHref}
              className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-secondary hover:text-light-primary transition-colors duration-150"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Enviar por correo</span>
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
