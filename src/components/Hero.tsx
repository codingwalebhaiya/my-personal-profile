import React from "react";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import { content } from "../data/content";
import { motion } from "framer-motion";

const Hero: React.FC = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  return (
    <section
      id="home"
      className=" bg-background min-h-screen flex flex-col justify-center relative overflow-hidden "
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[300px] h-[300px] md:w-[500px] md:h-[500px]
    bg-primary/30 rounded-full blur-[120px]"
        />
      </div>

      <div>
        <motion.div
          variants={fadeInUp}
          className="mt-16 flex justify-center relative z-10"
        >
          <img
            src={content.hero.image}
            alt="Profile"
            className=" w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48
      rounded-full
      object-cover
      border-4 border-primary/20"
          />
        </motion.div>
      </div>

      <div className="container mx-auto px-4 md:px-8 ">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
        

          <motion.h1
            variants={fadeInUp}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl
    font-bold
    leading-tight
    tracking-tight
    mb-2"
          >
            {content.hero.headline}
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-lg md:text-2xl sm:text-xl font-medium text-muted-foreground mb-6 border border-white/10
      bg-white/5 dark:bg-black/10 " 
          >
            {content.hero.subheadline}
          </motion.p>

       

          <motion.p
            variants={fadeInUp}
            className="text-base sm:text-lg text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            {content.hero.description}
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up"
          >
            <Button size="lg" className="gap-2">
              {content.hero.primaryCta}
              <ArrowRight size={20} />
            </Button>
            <Button size="lg" variant="outline" className="gap-2">
              {content.hero.secondaryCta}
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
