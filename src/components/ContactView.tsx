import {
  CheckCircle2,
  Clock,
  Contact,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  User,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import type { ServiceName } from '../types';
import { QuoteForm } from './QuoteForm';

interface ContactViewProps {
  preselectedService?: ServiceName | '';
}

const AVAILABLE_SERVICES = [
  'Obras civiles',
  'Ingeniería de detalle',
  'Soldadura de HDPE (hasta 630 mm y láminas)',
  'Fibra de vidrio FRP',
  'Mantenimiento minero',
];

export function ContactView({ preselectedService = '' }: ContactViewProps) {
  return (
    <>
      {/* Encabezado institucional de Contacto */}
      <section className="bg-light-primary text-light-on-primary py-section-sm border-b border-light-primary-container">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-md">
          <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded bg-light-primary-container border border-light-on-primary-container/25 text-light-on-primary w-fit">
            <Clock className="w-4 h-4 text-safety-orange shrink-0" aria-hidden="true" />
            <span className="font-label text-label-sm">{COMPANY_INFO.scheduleLabel}</span>
          </div>

          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance max-w-3xl">
            Contacto y solicitud de cotización
          </h1>

          <p className="font-body text-body-lg text-light-on-primary-container max-w-2xl text-pretty">
            Comunicación directa para requerimientos en faena minera, planta industrial y obras
            civiles.
          </p>
        </div>
      </section>

      {/* Datos directos + Formulario */}
      <section
        id="formulario-contacto"
        className="bg-light-surface-container-low py-section-sm md:py-section-lg"
      >
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="rounded-md border border-light-outline-variant bg-light-surface p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
                <Contact className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                <h2 className="font-headline text-title-lg text-light-primary">
                  Datos de contacto
                </h2>
              </div>

              <div className="flex items-start gap-gutter-md">
                <User className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Contacto
                  </span>
                  <span className="font-body text-title-md text-light-primary">
                    {COMPANY_INFO.contactPerson}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <Phone className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Teléfono
                  </span>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-body text-title-md text-light-primary hover:text-light-secondary tabular-nums transition-colors duration-150"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <Mail className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Correo
                  </span>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="font-body text-title-md text-light-primary hover:text-light-secondary break-all transition-colors duration-150"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <MapPin className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Dirección
                  </span>
                  <span className="font-body text-title-md text-light-primary">
                    {COMPANY_INFO.address}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <Clock className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Horario
                  </span>
                  <span className="font-body text-title-md text-light-primary">
                    {COMPANY_INFO.schedule}
                  </span>
                </div>
              </div>

              <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-wrap gap-gutter-sm">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded border border-light-primary bg-light-surface text-light-primary font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Llamar ahora</span>
                </a>

                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-whatsapp-green text-on-whatsapp-green font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp-green transition-colors duration-150"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>Escribir por WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="rounded-md border border-light-outline-variant bg-light-surface p-gutter-lg flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-title-lg text-light-primary">
                Servicios disponibles
              </h3>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-light-on-surface-variant">
                {AVAILABLE_SERVICES.map((item) => (
                  <li key={item} className="flex items-start gap-gutter-sm">
                    <CheckCircle2
                      className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="lg:col-span-7 rounded-md border border-light-outline-variant bg-light-surface p-gutter-lg md:p-gutter-xl">
            <div className="flex flex-col gap-gutter-xs mb-gutter-lg">
              <span className="font-label text-label-sm text-light-secondary">
                Formulario de cotización
              </span>
              <h2 className="font-headline text-headline-md text-light-primary">
                Envíe los antecedentes de su requerimiento
              </h2>
            </div>

            <QuoteForm
              preselectedService={preselectedService}
              rows={5}
              messagePlaceholder="Describa el alcance del proyecto, ubicación o requerimiento en faena..."
            />
          </div>
        </div>
      </section>
    </>
  );
}
