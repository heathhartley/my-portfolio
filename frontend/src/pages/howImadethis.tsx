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
          {/* Building this portfolio was an exercise in modern web development best practices. I wanted something visually appealing, performant, maintainable, and that showcased my technical skills. */}
        I built this portfolio as an exercise in modern web development and AWS best practices — creating a fast, maintainable, and visually engaging site that costs less than $1 to host.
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
                title: 'React, TypeScript & Tailwind',
                desc: 'Core frontend stack providing type safety, excellent developer experience, and utility-first styling for fast, responsive UI.',
                badges: ['React 18', 'TypeScript', 'Tailwind v4', 'Responsive', 'Hooks'],
            },
            {
                title: 'AWS',
                desc: 'Hosting and cloud infrastructure for a fast, scalable, and cost-efficient portfolio.',
                badges: ['S3', 'CloudFront', 'Serverless'],
            },
            {
                title: 'GitHub Actions',
                desc: 'Automated CI/CD workflows for testing, building, and deploying the site.',
                badges: ['CI/CD', 'Automation', 'Workflow'],
            },
            {
                title: 'Performance & Cost Optimization',
                desc: 'Built for speed and efficiency, keeping hosting costs under $1 while following modern web best practices.',
                badges: ['Optimized', 'Fast Loading', 'Cost-Efficient', 'Best Practices'],
            },
            ].map(stack => (
            <Card key={stack.title}>
                <CardHeader>
                    <CardTitle>{stack.title}</CardTitle>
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
              title: 'Planning',
              desc: 'Defined the approach to build a full-featured, modern portfolio website for under $1 hosting cost.',
            },
            {
              number: '2',
              title: 'Designing',
              desc: 'Created wireframes and page structure (Home, About, How I Made This) in Figma, focusing on clean, content-first design.',
            },
            {
              number: '3',
              title: 'Setting Up the Foundation',
              desc: 'Initialized a React project with TypeScript and Tailwind CSS, establishing the core frontend stack for maintainable, responsive UI.',
            },
            {
              number: '4',
              title: 'Building the Web App',
              desc: 'Developed reusable components such as Cards, Buttons, and Badges, and populated pages with portfolio content including skills, projects, and experience.',
            },
            {
              number: '5',
              title: 'Deploying the Web App',
              desc: 'Provisioned AWS infrastructure (S3, CloudFront) to host the website securely, cost-efficiently, and globally accessible.',
            },
            {
              number: '6',
              title: 'Implementing CI/CD',
              desc: 'Set up GitHub Actions workflows for automated testing, building, and continuous deployment to AWS.',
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
          <h2>Future Enhancements</h2>
        </div>
        <div className="space-y-4">
          {[
            {
              title: 'Custom Domain',
              desc: 'Add a professional custom domain using AWS Route 53.',
            },
            {
              title: 'Contact Form',
              desc: 'Implement serverless forms via lambda for inquiries and user feedback.',
            },
            {
              title: 'Analytics & Tracking',
              desc: 'Integrate analytics to monitor traffic and user engagement.',
            },
            {
              title: 'Dark Mode & Theme Toggle',
              desc: 'Support light/dark themes for improved accessibility and UX.',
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
              Thoughtful planning keeps projects on track and ensures time is spent on what matters most.
            </p>
            <p className="text-muted-foreground">
              Serverless architectures make deployment and scaling simple, while keeping costs low.
            </p>
            <p className="text-muted-foreground">
              CI/CD pipelines streamline updates, reduce manual errors, and make continuous delivery sustainable.
            </p>
          </CardContent>
        </Card>
      </section>

    </div>
  );
}
