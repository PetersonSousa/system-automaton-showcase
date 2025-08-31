import { CheckCircle, Users, Award, Clock } from 'lucide-react';

const About = () => {
  const stats = [
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      number: "100+",
      label: "Clientes Atendidos"
    },
    {
      icon: <Award className="w-8 h-8 text-primary" />,
      number: "200+",
      label: "Projetos Entregues"
    },
    {
      icon: <Clock className="w-8 h-8 text-primary" />,
      number: "5+",
      label: "Anos de Experiência"
    }
  ];

  const benefits = [
    "Equipe especializada e certificada",
    "Metodologia ágil de desenvolvimento",
    "Suporte técnico contínuo",
    "Soluções escaláveis e seguras",
    "Entrega dentro do prazo",
    "Preços competitivos"
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="section-title text-left mb-6">
              Sobre a TechSolutions - teste 1234
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Somos uma empresa especializada em desenvolvimento de sistemas e automação, 
              com foco em entregar soluções tecnológicas que realmente fazem a diferença 
              no dia a dia das empresas.
            </p>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Nossa missão é transformar processos complexos em soluções simples e eficientes, 
              utilizando as melhores práticas de desenvolvimento e as tecnologias mais modernas 
              do mercado.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="space-y-8">
            <div className="service-card">
              <h3 className="text-2xl font-semibold mb-8 text-center text-foreground">
                Nossa Experiência
              </h3>
              <div className="grid grid-cols-1 gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="flex justify-center mb-4">
                      {stat.icon}
                    </div>
                    <div className="text-3xl font-bold text-primary mb-2">
                      {stat.number}
                    </div>
                    <div className="text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center">
              <button 
                onClick={() => {
                  const element = document.getElementById('contact');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="btn-hero w-full"
              >
                Vamos Conversar
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;