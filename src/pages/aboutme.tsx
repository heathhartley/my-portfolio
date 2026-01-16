import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, Briefcase, Target , GraduationCap } from 'lucide-react';
import { FaGithub, FaLinkedin } from "react-icons/fa";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/card';
import { Button } from '../components/button';

export default function About() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
      {/* INTRO */}
      <section className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="mb-4">About Me</h1>
          <p className="text-muted-foreground mb-6 max-w-xl">
            I’m a software engineer focused on building scalable AI-driven
            systems that solve real operational problems. My work lives at
            the intersection of cloud infrastructure, backend engineering,
            and applied machine learning.
          </p>

          <p className="text-muted-foreground mb-8 max-w-xl">
            I enjoy taking ambiguous problems, designing clear architectures,
            and delivering production-grade solutions that reduce manual effort,
            improve reliability, and scale with business growth.
          </p>

          <div className="flex flex-wrap gap-4">
             <Button
                variant="default"
                className="gap-2"
                onClick={() => window.open("https://github.com/heathhartley/my-portfolio", "_blank")}
                >
                <FaGithub size={20} />
                GitHub
            </Button>
            <Button 
                variant="outline" className="gap-2" 
                onClick={() => window.open("https://www.linkedin.com/in/heathhartley/", "_blank")}>
                <FaLinkedin size={18} />
                LinkedIn
            </Button>
            <Button
            variant="outline"
            className="gap-2"
            onClick={(e) => {
                e.preventDefault(); // prevent any default behavior
                window.location.href = "mailto:heathhartley55@gmail.com";
            }}
            >
            <Mail size={18} />
            Email
            </Button>
          </div>
        </motion.div>

        {/* QUICK FACTS */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Card>
            <CardHeader>
              <MapPin />
              <CardTitle>Location</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>United States (Remote-friendly)</CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Target />
              <CardTitle>Focus</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                AI Systems · Cloud Architecture · Backend Engineering
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <GraduationCap />
              <CardTitle>Background</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Software Engineering with strong cloud and AI emphasis
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Briefcase />
              <CardTitle>Experience</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Production systems processing 700K+ documents/month
              </CardDescription>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* STORY */}
      <section>
        <motion.h2
          className="mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          My Journey
        </motion.h2>

        <div className="space-y-6 max-w-3xl">
          <p className="text-muted-foreground">
            I started my career focused on full-stack development, but quickly
            gravitated toward backend systems and infrastructure. I enjoy
            working close to the data, optimizing pipelines, and making systems
            resilient at scale.
          </p>

          <p className="text-muted-foreground">
            Over time, my work shifted into AI-powered systems — integrating
            large language models into real workflows, designing guardrails,
            and ensuring performance, cost efficiency, and reliability.
          </p>

          <p className="text-muted-foreground">
            Today, I specialize in cloud-native AI platforms, serverless
            architectures, and systems that turn automation into measurable
            business impact.
          </p>
        </div>
      </section>

      {/* VALUES */}
      <section>
        <h2 className="mb-8">How I Work</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'Clarity First',
              desc: 'I prioritize clear system design, documentation, and tradeoff analysis before writing code.',
            },
            {
              title: 'Production Mindset',
              desc: 'Monitoring, cost, latency, and failure modes are part of the build—not an afterthought.',
            },
            {
              title: 'Leverage Automation',
              desc: 'I focus on eliminating repetitive work through tooling, AI, and better system design.',
            },
          ].map((item) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{item.desc}</CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <h2 className="mb-4">Want to Work Together?</h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            I’m always interested in meaningful engineering challenges,
            especially around AI systems, cloud platforms, and scalable
            backend architecture.
          </p>
          <Button className="gap-2">
            <Mail size={18} />
            Get in Touch
          </Button>
        </motion.div>
      </section>
    </div>
  );
}
