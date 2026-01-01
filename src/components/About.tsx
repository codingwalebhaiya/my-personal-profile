import React from 'react'
import { Card, CardContent } from './ui/card'
import { CheckCircle, Code, Cpu, Zap, Target, Users } from 'lucide-react'
import { content } from '../data/content'

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-slate-100 dark:bg-grid-slate-900/20 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]" />
      
      <div className="container mx-auto px-4 md:px-8 relative">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 relative">
              <span className="relative inline-block">
                {content.about.title}
                <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-primary/50 rounded-full"></span>
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Bridging full-stack engineering with cutting-edge AI solutions
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Column - Profile & Description */}
            <div className="space-y-8">
              {/* Profile Card */}
              <Card className="border-2 border-primary/10 hover:border-primary/20 transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    {/* Avatar/Icon */}
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg">
                        <Code className="text-white" size={28} />
                      </div>
                    </div>
                    
                    {/* Profile Info */}
                    <div className="flex-grow">
                      <h3 className="text-xl font-bold mb-2">GenAI Developer</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Specializing in AI-powered web applications since 2020
                      </p>
                      
                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-primary">50+</div>
                          <div className="text-xs text-muted-foreground">Projects</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-primary">30+</div>
                          <div className="text-xs text-muted-foreground">Clients</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-primary">100%</div>
                          <div className="text-xs text-muted-foreground">Satisfaction</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Description */}
              <div className="space-y-6">
                <p className="text-lg leading-relaxed">
                  {content.about.description}
                </p>
                
                <div className="space-y-4">
                  {content.about.details.map((detail, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="text-primary mt-1 flex-shrink-0" size={18} />
                      <p className="text-muted-foreground">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Expertise & Value Props */}
            <div className="space-y-8">
              {/* What I Help With */}
              <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/10">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Target className="text-primary" size={20} />
                    What I Help With
                  </h3>
                  
                  <div className="space-y-6">
                    {content.about.whatIHelpWith.map((item, index) => {
                      const icons = [Cpu, Zap, Users]
                      const Icon = icons[index] || Cpu
                      
                      return (
                        <div key={item} className="flex items-start gap-4 p-4 rounded-lg bg-background/50 hover:bg-background transition-colors">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Icon className="text-primary" size={20} />
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">{item}</h4>
                            <p className="text-sm text-muted-foreground">
                              {getHelpDescription(index)}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Tech Focus Areas */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg border bg-background hover:bg-muted/30 transition-all group">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-md bg-blue-500/10">
                      <Code className="text-blue-500" size={18} />
                    </div>
                    <h4 className="font-semibold">Full-Stack</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    React, Node.js, TypeScript, scalable architectures
                  </p>
                </div>
                
                <div className="p-4 rounded-lg border bg-background hover:bg-muted/30 transition-all group">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-md bg-purple-500/10">
                      <Cpu className="text-purple-500" size={18} />
                    </div>
                    <h4 className="font-semibold">AI/ML Focus</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    LLMs, RAG, embeddings, prompt engineering
                  </p>
                </div>
              </div>

              {/* Work Style */}
              <Card>
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-4">Why Work With Me</h4>
                  <ul className="space-y-3">
                    {[
                      "Clear communication & regular updates",
                      "Focus on business value over tech hype",
                      "Production-ready code from day one",
                      "Ongoing support & maintenance"
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* CTA Banner */}
          <div className="mt-16">
            <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div>
                    <h3 className="text-xl font-bold mb-2">Ready to Build Your AI Solution?</h3>
                    <p className="text-muted-foreground">
                      Let's discuss how AI can transform your business
                    </p>
                  </div>
                  <a 
                    href="#contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors shadow-sm hover:shadow-md"
                  >
                    Start a Conversation
                    <Zap size={18} />
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

// Helper function for descriptions
function getHelpDescription(index: number): string {
  const descriptions = [
    "From concept to deployment, I build complete AI applications that solve real business problems.",
    "Streamline operations with intelligent automation and AI-assisted workflows.",
    "Robust backend systems designed to handle AI workloads at any scale."
  ]
  return descriptions[index] || descriptions[0]
}

export default About