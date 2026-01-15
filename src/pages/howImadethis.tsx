import { Palette, Zap, CheckCircle2, Layers, Terminal } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/card';
import { Badge } from '../components/badge';
import { motion } from 'framer-motion';

export default function HowIMadeThis() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
      {/* INTRO */}
      <section>
        <motion.h1
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          How I Made This Website
        </motion.h1>
        <motion.p
          className="text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Building this portfolio was an exercise in modern web development best practices. I wanted something visually appealing, performant, maintainable, and that showcased my technical skills.
        </motion.p>
      </section>

      {/* TECH STACK */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Layers className="text-primary" size={28} />
          <h2>Tech Stack</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: 'React & TypeScript',
              desc: 'Core framework with type safety and excellent developer experience.',
              badges: ['React 18', 'TypeScript', 'Hooks'],
            },
            {
              title: 'Tailwind CSS',
              desc: 'Utility-first CSS framework for rapid styling and responsive design.',
              badges: ['Tailwind v4', 'Custom Theme', 'Responsive'],
            },
            {
              title: 'Lucide React',
              desc: 'Lightweight, tree-shakeable icon library for cohesive visual language.',
              badges: ['SVG Icons', 'Customizable', 'Accessible'],
            },
            {
              title: 'Component Library',
              desc: 'Custom reusable UI components following shadcn/ui patterns.',
              badges: ['Reusable', 'Accessible', 'Customizable'],
            },
          ].map(stack => (
            <Card key={stack.title}>
              <CardHeader>
                <CardTitle>{stack.title}</CardTitle>
                <CardDescription>{stack.desc.split('.')[0]}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{stack.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {stack.badges.map(b => <Badge key={b}>{b}</Badge>)}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* DEVELOPMENT PROCESS */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Terminal className="text-primary" size={28} />
          <h2>Development Process</h2>
        </div>
        <div className="space-y-6">
          {[
            {
              number: '1',
              title: 'Planning & Design',
              desc: 'Sketched structure and pages (Home, About, How I Made This). Focused on clean, content-first design.',
            },
            {
              number: '2',
              title: 'Setting Up the Foundation',
              desc: 'Initialized project with TypeScript + Tailwind. Set up navigation using React state.',
            },
            {
              number: '3',
              title: 'Building Components',
              desc: 'Created reusable Cards, Buttons, Badges. Ensured consistency across pages.',
            },
            {
              number: '4',
              title: 'Content Creation',
              desc: 'Populated pages with meaningful content, professional experience, skills, and project highlights.',
            },
            {
              number: '5',
              title: 'Responsive Design',
              desc: 'Ensured mobile-first responsiveness. Navigation transforms to mobile menu and content reflows smoothly.',
            },
          ].map(step => (
            <Card key={step.number}>
              <CardHeader>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary">{step.number}</span>
                  </div>
                  <div>
                    <CardTitle>{step.title}</CardTitle>
                    <CardDescription className="mt-2">{step.desc}</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* KEY FEATURES */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Zap className="text-primary" size={28} />
          <h2>Key Features & Decisions</h2>
        </div>
        <div className="space-y-4">
          {[
            {
              title: 'Single Page Application',
              desc: 'Client-side routing keeps bundle size small and provides instant transitions.',
            },
            {
              title: 'Mobile-First Design',
              desc: 'All components built mobile-first, enhanced for larger screens.',
            },
            {
              title: 'Performance Optimized',
              desc: 'Used React best practices and Tailwind JIT for optimal performance.',
            },
            {
              title: 'Accessible & Semantic',
              desc: 'Proper HTML semantics and keyboard navigation for WCAG compliance.',
            },
            {
              title: 'Maintainable Code',
              desc: 'Logical file organization, TypeScript, consistent naming conventions.',
            },
          ].map(feature => (
            <Card key={feature.title}>
              <CardContent className="pt-6">
                <div className="flex gap-3">
                  <CheckCircle2 className="text-primary flex-shrink-0" size={24} />
                  <div>
                    <h3 className="mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.desc}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* LESSONS LEARNED */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Palette className="text-primary" size={28} />
          <h2>Lessons Learned</h2>
        </div>
        <Card>
          <CardContent className="pt-6 space-y-4">
            <p className="text-muted-foreground">
              Simplicity matters: avoided full routing/state libraries for a small, maintainable site.
            </p>
            <p className="text-muted-foreground">
              Component-based architecture allowed reuse of Cards and Badges across pages, saving time and ensuring consistency.
            </p>
            <p className="text-muted-foreground">
              Good software is about choosing the right tools and executing with care, not just using the latest tech.
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
