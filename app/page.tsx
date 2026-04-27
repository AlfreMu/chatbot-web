import { MessageCircle, Bot, Zap, Users, Shield, CheckCircle, Sparkles } from "lucide-react"
import Link from "next/link"

const features = [
  { icon: Bot, text: "Respuestas automatizadas", color: "text-primary" },
  { icon: Zap, text: "Menús interactivos", color: "text-highlight" },
  { icon: Users, text: "Derivación humana", color: "text-accent" },
]

const useCases = [
  { name: "Instituciones", color: "bg-primary/10 text-primary" },
  { name: "Comercios", color: "bg-accent/10 text-accent" },
  { name: "Estudios", color: "bg-highlight/10 text-highlight-foreground" },
  { name: "Organizaciones", color: "bg-secondary text-secondary-foreground" },
]

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary mb-8">
          <Sparkles className="h-3 w-3" />
          Hecho en Argentina
        </div>
        
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl mb-5 text-balance text-foreground">
          GSNM <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">Chatbots</span>
        </h1>
        
        <p className="max-w-md text-muted-foreground text-lg mb-10 text-pretty leading-relaxed">
          Chatbots para WhatsApp que agilizan consultas y mejoran la comunicación con tus clientes.
        </p>

        {/* Features */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {features.map((f) => (
            <div key={f.text} className="flex items-center gap-2.5 rounded-xl bg-card border border-border px-5 py-3 shadow-sm">
              <f.icon className={`h-4 w-4 ${f.color}`} />
              <span className="text-sm font-medium text-foreground">{f.text}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <Link
          href="https://wa.me/5491160363486"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-accent-foreground transition-all hover:brightness-110 hover:scale-105 shadow-lg shadow-accent/30"
        >
          <MessageCircle className="h-5 w-5" />
          Contactar por WhatsApp
        </Link>

        {/* Use cases */}
        <div className="flex flex-wrap justify-center gap-2.5 mt-14">
          {useCases.map((uc) => (
            <span key={uc.name} className={`rounded-full px-4 py-1.5 text-xs font-medium ${uc.color}`}>
              {uc.name}
            </span>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-6 bg-card/50">
        <div className="mx-auto max-w-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-primary" />
              <span>Uso responsable</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle className="h-3.5 w-3.5 text-accent" />
              <span>Meta Partner Policies</span>
            </div>
          </div>
          <span>© {new Date().getFullYear()} GSNM</span>
        </div>
      </footer>
    </main>
  )
}
