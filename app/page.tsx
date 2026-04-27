import {
  Bot,
  CheckCircle,
  MessageCircle,
  Shield,
  Sparkles,
  Users,
  Zap,
} from "lucide-react"
import Link from "next/link"

const heroFeatures = [
  { icon: Bot, text: "Respuestas automatizadas", color: "text-primary" },
  { icon: Zap, text: "Menús interactivos", color: "text-highlight" },
  { icon: Users, text: "Derivación humana", color: "text-accent" },
]

const services = [
  {
    icon: Bot,
    title: "Respuestas automatizadas",
    description: "Mensajes automáticos para consultas frecuentes y primeros contactos.",
    color: "text-primary",
  },
  {
    icon: Zap,
    title: "Menús interactivos",
    description: "Opciones simples para ordenar conversaciones y guiar al usuario.",
    color: "text-highlight",
  },
  {
    icon: Users,
    title: "Derivación humana",
    description: "Escalamiento a una persona cuando el caso necesita contexto o seguimiento.",
    color: "text-accent",
  },
  {
    icon: CheckCircle,
    title: "Prototipos para validar ideas",
    description: "Pruebas livianas para evaluar flujos antes de implementaciones más amplias.",
    color: "text-primary",
  },
]

const useCases = [
  { name: "Instituciones", color: "bg-primary/10 text-primary" },
  { name: "Comercios", color: "bg-accent/10 text-accent" },
  { name: "Estudios", color: "bg-highlight/10 text-highlight-foreground" },
  { name: "Organizaciones", color: "bg-secondary text-secondary-foreground" },
]

const footerLinks = [
  { href: "#privacidad", label: "Política de privacidad" },
  { href: "#uso-responsable", label: "Uso responsable" },
]

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <section className="flex-1 px-6 py-20 text-center">
        <div className="mx-auto max-w-6xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary mb-8">
            <Sparkles className="h-3 w-3" />
            Hecho en Argentina
          </div>

          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl mb-5 text-balance text-foreground">
            GSNM{" "}
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Chatbots
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-muted-foreground text-lg mb-10 text-pretty leading-relaxed">
            Chatbots para WhatsApp que agilizan consultas y mejoran la comunicación con tus clientes.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {heroFeatures.map((feature) => (
              <div
                key={feature.text}
                className="flex items-center gap-2.5 rounded-xl bg-card border border-border px-5 py-3 shadow-sm"
              >
                <feature.icon className={`h-4 w-4 ${feature.color}`} />
                <span className="text-sm font-medium text-foreground">{feature.text}</span>
              </div>
            ))}
          </div>

          <Link
            href="https://wa.me/5491160363486"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-accent-foreground transition-all hover:brightness-110 hover:scale-105 shadow-lg shadow-accent/30"
          >
            <MessageCircle className="h-5 w-5" />
            Contactar por WhatsApp
          </Link>

          <div className="flex flex-wrap justify-center gap-2.5 mt-14">
            {useCases.map((useCase) => (
              <span key={useCase.name} className={`rounded-full px-4 py-1.5 text-xs font-medium ${useCase.color}`}>
                {useCase.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 pb-16">
        <section id="que-hacemos" className="rounded-3xl border border-border bg-card p-8 shadow-sm sm:p-10">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">¿Qué hacemos?</p>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Soluciones conversacionales claras y livianas
            </h2>
            <p className="text-base leading-7 text-muted-foreground">
              Desarrollamos prototipos y soluciones de chatbots informativos para WhatsApp, orientados a responder
              preguntas frecuentes, ordenar consultas y derivar a una persona humana cuando sea necesario.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <article key={service.title} className="rounded-2xl border border-border bg-background p-5 shadow-sm">
                <service.icon className={`mb-4 h-5 w-5 ${service.color}`} />
                <h3 className="mb-2 text-base font-semibold text-foreground">{service.title}</h3>
                <p className="text-sm leading-6 text-muted-foreground">{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="uso-responsable" className="rounded-3xl border border-border bg-card p-8 shadow-sm sm:p-10">
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Uso responsable</p>
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Automatización con límites claros
              </h2>
              <div className="space-y-4 text-base leading-7 text-muted-foreground">
                <p>
                  Nuestros chatbots están pensados para responder consultas frecuentes, ordenar mensajes y facilitar la
                  derivación a una persona humana cuando sea necesario.
                </p>
                <p>
                  No enviamos spam ni mensajes masivos no solicitados. Las conversaciones deben iniciarse por el
                  usuario o realizarse dentro de los canales permitidos por WhatsApp Business.
                </p>
                <p>El usuario siempre puede solicitar atención humana o dejar de interactuar con el bot.</p>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-secondary p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Shield className="h-4 w-4 text-primary" />
                Principios básicos
              </div>
              <ul className="mt-5 space-y-4 text-sm leading-6 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  Atención enfocada en consultas frecuentes y organización inicial de mensajes.
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  Interacciones iniciadas por el usuario o dentro de los canales permitidos.
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  Posibilidad de derivación humana cuando el flujo automatizado no alcanza.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section id="privacidad" className="rounded-3xl border border-border bg-card p-8 shadow-sm sm:p-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Privacidad</p>
          <div className="max-w-4xl space-y-4 text-base leading-7 text-muted-foreground">
            <p>
              Este sitio corresponde a GSNM Chatbots, un proyecto de desarrollo de chatbots informativos para
              WhatsApp.
            </p>
            <p>
              La información que una persona envía por WhatsApp se utiliza únicamente para responder su consulta,
              orientar la conversación o facilitar una derivación a un representante humano cuando corresponda.
            </p>
            <p>No vendemos, alquilamos ni compartimos datos personales con terceros para fines comerciales.</p>
            <p>
              No solicitamos claves, contraseñas, datos bancarios, números completos de tarjetas, información médica
              ni otros datos sensibles de forma automática.
            </p>
            <p>
              El usuario puede solicitar la revisión o eliminación de la información enviada contactándonos a{" "}
              <a href="mailto:muniz.gonzalo1@gmail.com" className="font-medium text-primary underline underline-offset-4">
                muniz.gonzalo1@gmail.com
              </a>
              .
            </p>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <section id="contacto" className="rounded-3xl border border-border bg-card p-8 shadow-sm sm:p-10">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Contacto</p>
            <div className="space-y-3 text-base leading-7 text-muted-foreground">
              <p className="text-xl font-semibold text-foreground">GSNM Chatbots</p>
              <p>Argentina</p>
              <p>
                Email:{" "}
                <a href="mailto:muniz.gonzalo1@gmail.com" className="font-medium text-primary underline underline-offset-4">
                  muniz.gonzalo1@gmail.com
                </a>
              </p>
              <p>
                WhatsApp:{" "}
                <a
                  href="https://wa.me/5491160363486"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline underline-offset-4"
                >
                  +54 9 11 6036-3486
                </a>
              </p>
            </div>
          </section>

          <section id="aviso" className="rounded-3xl border border-border bg-card p-8 shadow-sm sm:p-10">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Aviso</p>
            <div className="space-y-4 text-base leading-7 text-muted-foreground">
              <p>
                GSNM Chatbots no representa a WhatsApp ni a Meta. WhatsApp es una marca registrada de sus respectivos
                titulares.
              </p>
              <p>
                Este sitio no representa un canal oficial de ninguna institución pública o privada salvo autorización
                expresa.
              </p>
            </div>
          </section>
        </div>
      </div>

      <footer className="border-t border-border px-6 py-6 bg-card/50">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-primary" />
              <span>Argentina</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle className="h-3.5 w-3.5 text-accent" />
              <span>© 2026 GSNM</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-foreground">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </main>
  )
}
