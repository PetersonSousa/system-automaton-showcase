import { Code, Cog, Database, Zap } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Code className="w-12 h-12 text-primary" />,
      title: "Desenvolvimento de Sistemas",
      description: "Criamos sistemas web e desktop personalizados, desde aplicações simples até plataformas empresariais complexas com tecnologias modernas."
    },
    {
      icon: <Cog className="w-12 h-12 text-primary" />,
      title: "Automação de Processos",
      description: "Automatizamos tarefas repetitivas e processos empresariais, aumentando a eficiência e reduzindo custos operacionais."
    },
    {
      icon: <Database className="w-12 h-12 text-primary" />,
      title: "Integração de Dados",
      description: "Conectamos diferentes sistemas e bancos de dados, criando fluxos de informação seamless para sua empresa."
    },
    {
      icon: <Zap className="w-12 h-12 text-primary" />,
      title: "Otimização de Performance",
      description: "Analisamos e otimizamos sistemas existentes para melhor performance, escalabilidade e confiabilidade."
    }
  ];

  return (
    <section id="services" className="py-20 bg-tech-gray-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">
            Nossos Serviços
          </h2>
          <p className="section-subtitle">
            Oferecemos soluções completas em tecnologia para transformar 
            e modernizar os processos da sua empresa
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="service-card text-center">
              <div className="flex justify-center mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold mb-4 text-foreground">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button 
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="btn-hero"
          >
            Solicitar Consulta Gratuita
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;