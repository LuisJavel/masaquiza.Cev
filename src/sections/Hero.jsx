import {
  ArrowBigRight,
  ChevronDown,
  Facebook,
  Github,
  Linkedin,
  Twitter,
  Download,
} from "lucide-react";
import Button from "../components/Button";
import Anamitiobutton from "../components/Anamitiobutton";

const skills = [
  "React",
  "React Native",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express",
  "Paython",
  "PostgreSQL",
  "MongoDB",
  "AWS",
  "Vercel",
  "Tailwind CSS",
  "Prisma",
  "Jest",
  "Cypress",
  "Figma",
  "Git",
  "GitHub Actions",
];

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* bg */}
      <div className="absolute inset-0">
        <img
          src="hero-bg.jpg"
          alt="hero-bg"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background "></div>
      </div>

      {/* green dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "#20b2a6",
              // eslint-disable-next-line react-hooks/purity
              left: `${Math.random() * 100}%`,
              // eslint-disable-next-line react-hooks/purity
              top: `${Math.random() * 100}%`,
              animation: `slow-drift ${
                // eslint-disable-next-line react-hooks/purity
                15 + Math.random() * 10
              }s ease-in-out infinite`,
              // eslint-disable-next-line react-hooks/purity
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>
      {/* content */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* text content */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py2 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Software Engineer * React Especialista
              </span>
            </div>

            {/* Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                Creador{" "}
                <span className="text-primary glow-text">digitales</span>
                <br />
                Experto en
                <br />
                <span className="font-serif italic font-normal text-white">
                  Codificacion
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg animate-fade-in delay-200 animation-delay-800">
                Hola! Soy Luis Masaquiza, un desarrollador de software
                apasionado por la tecnología y la innovación. Actualmente,
                trabajo como Software Engineer en el proyecto de React,
                especialista en React Native. Además, soy un entusiasta de la
                programación y siempre estoy buscando nuevas formas de mejorar
                mis habilidades y experiencias en el mundo del software.
              </p>
            </div>

            {/* CTA button */}
            <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
              <Button size="lg">
                Contactame
                <ArrowBigRight className="w-5 h5" />
              </Button>
              <Anamitiobutton>
                <Download className="w-5 h-5" />
                Descargar CV
              </Anamitiobutton>
            </div>

            {/* socials */}
            <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
              <span className="text-sm text-muted-foreground">Sigueme:</span>
              {[
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: Github, href: "#", label: "Github" },
                { icon: Linkedin, href: "#", label: "Linkedin" },
                { icon: Facebook, href: "#", label: "Facebook" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="p-2 rounded-full hover:bg-primary/10 hover:text-primary transition-all duration-300"
                >
                  {<social.icon className="w-5 h-5" />}
                </a>
              ))}
            </div>
          </div>
          {/* profile image */}
          <div className="relative animate-fade-in animation-delay-300">
            {/* profile image */}
            <div className="relative max-w-md mx-auto">
              <div className="absolute inset-0 rounded-3xl bg-linear-to-br from-primary via-transparent top-primary/10 blur-2xl animate-pulse" />
              <div className="relative glass rounded-3xl p-2 glow-border">
                <img
                  src="/public/profile-photo.jpg"
                  alt="Luis Javier Masaquiza"
                  className="w-full aspect-[4/5] rounded-2xl object-cover"
                />

                {/* floating badge */}
                <div className="absolute -bottom-4 -right-4 rounded-xl px-4 py-3 animate-float">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium text-muted-foreground">
                      Disponibilidad para trabajar
                    </span>
                  </div>
                </div>
                {/* star badge */}
                <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-4 animate-float animate-delay-500">
                  <di className="text-2xl font-bold text-primary">5+</di>
                  <div className="text-xs text-muted-foreground">
                    Año de Exp.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* skills */}
        <div className="mt-20 animate-fade-in animation-delay-600">
          <p className="text-sm text-muted-foreground mb-6 text-center">
            Techonologias donde yo trabajo:
          </p>
          <div className="relative overflow-hidden">
            <div className="flex animation-marquee">
              {[...skills, ...skills].map((skill, idx) => (
                <div key={idx} className="flex-shrink-0 px-8 py-4 ">
                  <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 
      animate-fade-in animation-delay-800"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
