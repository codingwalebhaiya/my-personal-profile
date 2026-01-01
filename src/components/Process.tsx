import React from 'react'
import { Card, CardContent } from './ui/card'
import { CheckCircle2 } from 'lucide-react'
import { content } from '../data/content'

const Process: React.FC = () => {
  return (
    <section id="process" className="py-20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {content.process.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A streamlined approach from concept to production
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-primary/20"></div>
          
          <div className="grid md:grid-cols-5 gap-8">
            {content.process.steps.map((step, index) => (
              <div key={step.name} className="relative">
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center text-center">
                      {/* Step number */}
                      <div className="mb-4 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-lg font-bold text-primary">
                          {index + 1}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-semibold mb-2">
                        {step.name}
                      </h3>
                      
                      <p className="text-muted-foreground">
                        {step.description}
                      </p>
                      
                      <CheckCircle2 
                        className="mt-4 text-primary/60" 
                        size={24} 
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Process