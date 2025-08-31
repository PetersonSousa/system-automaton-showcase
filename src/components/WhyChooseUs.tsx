import { Shield, Clock, Users, Trophy } from 'lucide-react';

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "Segurança e Confiabilidade",
      description: "Utilizamos as melhores práticas de segurança e desenvolvimento para garantir que seus sistemas sejam robustos e confiáveis."
    },
    {
      icon: <Clock className="w-8 h-8 text-primary" />,
      title: "Entrega no Prazo",
      description: "Cumprimos rigorosamente os prazos estabelecidos, utilizando metodologias ágeis para garantir entregas eficientes."
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Suporte Especializado",
      description: "Nossa equipe oferece suporte contínuo e está sempre disponível para ajudar com dúvidas e atualizações."
    },
    {
      icon: <Trophy className="w-8 h-8 text-primary" />,
      title: "Qualidade Comprovada",
      description: "Mais de 100 clientes satisfeitos e 200 projetos entregues com sucesso demonstram nossa excelência."
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">
            Por Que Escolher a TechSolutions?
          </h2>
          <p className="section-subtitle">
            Combinamos experiência, tecnologia e dedicação para entregar 
            as melhores soluções para seu negócio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="text-center group">
              <div className="service-card h-full">
                <div className="flex justify-center mb-6">
                  <div className="p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-smooth">
                    {reason.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-foreground">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;