import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Code2,
  Rocket,
  Users,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../components/card";
import { Button } from "../components/button";

export default function Home() {
  const [terminalText, setTerminalText] = useState("");
  const [lineIndex, setLineIndex] = useState(0);

  const terminalLines = [
    "> Initializing system...",
    "> Loading profile: Heath_Hartley.exe",
    "> AI Systems Engineer | AWS AI Certified",
    "> Processing 700,000+ documents/month",
    "> Reduced manual review by 70%",
    "> System optimization: -13% latency",
    "> All systems operational ✓",
  ];

  useEffect(() => {
    if (lineIndex >= terminalLines.length) return;

    const line = terminalLines[lineIndex];
    let char = 0;

    const interval = setInterval(() => {
      setTerminalText((prev) => {
        const lines = prev.split("\n");
        lines[lineIndex] = line.slice(0, char);
        return lines.join("\n");
      });
      char++;

      if (char > line.length) {
        clearInterval(interval);
        setTimeout(() => {
          setTerminalText((prev) => prev + "\n");
          setLineIndex((i) => i + 1);
        }, 300);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [lineIndex]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-24">
      {/* HERO */}
      <section className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-2xl font-bold mb-4">
            Hi, I'm Heath Hartley
          </h1>
          <h2 className="text-muted-foreground mb-6">
            Software Engineer – AI Systems | AWS AI Certified
          </h2>
          <p className="max-w-xl text-muted-foreground mb-8">
            I build scalable AI-powered systems that process massive
            volumes of data and reduce operational overhead through
            automation and cloud-native design.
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

        {/* TERMINAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="bg-[#1e1e1e] rounded-lg border border-[#333] shadow-xl overflow-hidden">
            <div className="bg-[#2c2c2c] px-4 py-2 text-sm text-gray-400">
              terminal
            </div>
            <pre className="p-4 text-green-400 text-sm font-mono h-[260px] whitespace-pre-wrap">
              {terminalText}
              <span className="animate-pulse">▊</span>
            </pre>
          </div>
        </motion.div>
      </section>

      {/* METRICS */}
    <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
    {[
        { value: "700K+", label: "Docs / Month", color: "bg-blue-400", bgClass: "bg-blue-200" },
        { value: "70%", label: "Manual Reduction", color: "bg-green-400", bgClass: "bg-green-200" },
        { value: "25%", label: "Faster Delivery", color: "bg-purple-400", bgClass: "bg-purple-200" },
        { value: "17%", label: "Latency Improvement", color: "bg-orange-400", bgClass: "bg-orange-200" },
    ].map(({ value, label, color, bgClass }) => (
        <Card
        key={label}
        className="relative overflow-hidden group cursor-pointer transition-transform transform hover:-translate-y-1 hover:scale-105 hover:shadow-lg"
        >
        {/* Subtle hover background */}
        <div
            className={`${bgClass} absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity rounded-xl`}
        />

        {/* Card content */}
        <CardContent className="relative z-10 text-center">
            <h3 className={`text-1xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-br ${color} group-hover:brightness-125 transition-all`}>
            {value}
            </h3>

        <p className="text-1xl text-muted-foreground">{label}</p>
        </CardContent>
        </Card>
    ))}
    </section>


      {/* WHAT I DO */}
      <section>
        <h2 className="text-2xl font-semibold mb-8">What I Do</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <Code2 className="mb-4 text-blue-500" />
              <CardTitle>AI & LLM Systems</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Build production AI systems using pipelines, autonomous agents, large language models (LLMs), 
                and prompt optimization for reliable and scalable workflows
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Rocket className="mb-4 text-orange-500" />
              <CardTitle>Cloud Architecture</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Serverless, event-driven, microservice architectures on AWS 
                using Lambda, S3, DynamoDB, API Gateway, SQS, SNS, and CDK
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Users className="mb-4 text-green-500" />
              <CardTitle>Team Leadership</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Mentoring engineers and leading cross-functional
                teams to deliver scalable systems.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* PROJECTS */}
      <section>
        <h2 className="text-2xl font-semibold mb-8">Key Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>LLM Document Platform</CardTitle>
              <CardDescription>
                AWS Bedrock · Python · FastAPI
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                AI-powered document processing system handling
                hundreds of thousands of files monthly while
                reducing manual review.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Bulk Import System</CardTitle>
              <CardDescription>
                React · Next.js · AWS
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                High-throughput data ingestion platform built
                with scalable cloud infrastructure.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
