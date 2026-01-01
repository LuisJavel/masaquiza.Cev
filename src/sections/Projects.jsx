import { ArrowUp, ArrowUpRight, Github } from "lucide-react";
import Anamitiobutton from "../components/Anamitiobutton";

const proyectos = [
  {
    title: "React Native",
    description: "aplicacion para gestionar la tienda online",
    image: "/public/projects/project1.png",
    tags: ["React Native", "JavaScript", "TypeScript", "Node.js", "tailwind CSS"],
    url: "https://github.com/LuisMasaquza/React-Native-App",
  },
  {
    title: "React",
    description: "tienda online ecommerce",
    image: "/public/projects/project2.png",
    tags: ["React", "OpenAi", "Python", "Tailwind CSS"],
    url: "https://github.com/LuisMasaquza/React-App",
  },
  {
    title: "Next.js",
    description: "app de chat en tiempo real",
    image: "/public/projects/project3.png",
    tags: ["Next.js", "MongoDB", "Tailwind CSS", "socket.io"],
    url: "https://github.com/LuisMasaquza/Next-js-App",
  },
  {
    title: "TypeScript",
    description: "Collaborative TypeScript App",
    image: "/public/projects/project4.png",
    tags: ["TypeScript", "Node.js", "Express", "PostgreSQL"],
    url: "https://github.com/LuisMasaquza/TypeScript-App",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* section header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wide uppercase animate-fade-in">
            Proyectos Destacados
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Mis Trabajo{" "}
            <span className="font-serif italic font-normal text-white">
              {" "}
              Reciente hechos.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            Seleccion de algunos proyectos en los que he trabajado
            recientemente, mostrando mis habilidades y experiencia en desarrollo
            de software.
          </p>
        </div>

        {/* projects grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {proyectos.map((project, index) => (
            <div
              key={index}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1 "
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />
                {/* overlay */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.link}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                  <a className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all">
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">{project.title}</h3>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover: translate-x-1 group-hover:-translate-y-1 transition-all " />
                  </div>
                  <p className="text-muted-foreground text-sm">{project.description}</p>
                  <div className="flex flex-wrap gap-2">{project.tags.map((tag, idx) => <span className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-boder/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300" key={idx}>{tag}</span>)}</div>
              </div>
            </div>
          ))}
        </div>

        {/* View all projects */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <Anamitiobutton>
            Ver todos mis proyectos
            <ArrowUpRight className="w-5 h-5" />
          </Anamitiobutton>
        </div>
      </div>
    </section>
  );
};

export default Projects;
