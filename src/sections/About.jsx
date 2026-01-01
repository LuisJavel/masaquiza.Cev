import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlight = [
  {
    icon: Code2,
    title: "Limpiador de codigo",
    description:
      "mi papa es enojon como mi mama pero son muy buenos con migo son lo mejor de mi vida y mas con mi  herman@",
  },

  {
    icon: Rocket,
    title: "Actuacion",
    description:
      "mi papa es enojon como mi mama pero son muy buenos con migo son lo mejor de mi vida y mas con mi  herman@",
  },

  {
    icon: Users,
    title: "Barra de tarea",
    description:
      "mi papa es enojon como mi mama pero son muy buenos con migo son lo mejor de mi vida y mas con mi  herman@",
  },

  {
    icon: Lightbulb,
    title: "Inonaciones",
    description:
      "mi papa es enojon como mi mama pero son muy buenos con migo son lo mejor de mi vida y mas con mi  herman@",
  },
];

const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* left column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                Sobre mi
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Construyendo en el futuro,
              <span className="font-serif italic font-normal text-white">
                {" "}
                un componente a la vez
              </span>
            </h2>
            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                Soy un desarrollador de software con experiencia en la creación
                de interfaces de usuario, desarrollo de aplicaciones móviles y
                desarrollo de aplicaciones web. Actualmente, trabajo como
                Software Engineer en el proyecto de React, especialista en React
                Native. Además, soy un entusiasta de la programación y siempre
                estoy buscando nuevas formas de mejorar mis habilidades y
                experiencias en el mundo del software.
              </p>
              <p>
                Me apasiona la tecnología y la innovación, y estoy comprometido
                a crear soluciones de software que sean eficientes, escalables y
                fáciles de usar. Siempre estoy buscando nuevas oportunidades
                para aprender y crecer como desarrollador, y estoy emocionado
                por lo que el futuro tiene reservado en el mundo del software.
              </p>
              <p>
                Fuera del trabajo, disfruto explorando nuevas tecnologías,
                contribuyendo a proyectos de código abierto y compartiendo mis
                conocimientos con la comunidad de desarrolladores. Estoy
                emocionado por seguir creciendo en mi carrera y contribuir al
                desarrollo de software innovador y de alta calidad.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "Siempre estoy abierto a nuevas oportunidades y colaboraciones.
                No dudes en ponerte en contacto conmigo si tienes alguna idea
                emocionante o proyecto en mente. ¡Estoy ansioso por conectar y
                crear algo increíble juntos!"
              </p>
            </div>
          </div>
          {/* right column */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlight.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms`}}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
