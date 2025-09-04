"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { getProjectDetails } from "@/ai/flows/project-ai-description";
import { useToast } from "@/hooks/use-toast";
import { MatrixRain } from "@/components/matrix-rain";

type HistoryItem = {
  id: string;
  content: React.ReactNode;
};

const PROMPT = "guest@oyaon-portfolio:~$";

const WhoamiOutput = () => (
  <div>
    <p>&gt; EXECUTING 'whoami'...</p>
    <div className="mt-2 text-primary">
      <p className="font-bold text-lg">OYAON SULTAN</p>
      <p>
        <span className="text-foreground font-bold">LOCATION:</span> Dhaka, Bangladesh
      </p>
      <p>
        <span className="text-foreground font-bold">STATUS:</span> Software Engineer
      </p>
      <br />
      <p>
        <span className="text-foreground font-bold">BIO:</span> A Computer Science graduate with a
        mission to build elegant and efficient web solutions. My journey began with
        a deep curiosity for how things work, leading me from core PHP projects
        to complex machine learning models. I thrive on solving puzzles with
        code and turning ambitious ideas into reality. My primary toolkit
        includes PHP, JavaScript, and Python, but I'm always ready to adapt and
        learn new technologies.
      </p>
    </div>
  </div>
);

const SkillsOutput = () => {
  const skills = [
    { name: "LANGUAGES", level: 10, details: "Python, PHP, JavaScript, C++, HTML/CSS" },
    { name: "BACKEND", level: 8, details: "PHP, Database Integration (MySQL), RESTful APIs" },
    { name: "FRONTEND", level: 7, details: "HTML, CSS, JavaScript" },
    { name: "ML", level: 5, details: "TensorFlow, scikit-learn" },
    { name: "TOOLS", level: 10, details: "Git, VS Code" },
  ];
  return (
    <div>
      <p>&gt; SCANNING SKILLSET...</p>
      <div className="mt-2 space-y-1 text-primary">
        {skills.map(skill => (
          <div key={skill.name} className="flex flex-col sm:flex-row sm:items-center">
            <span className="text-foreground font-bold w-24 shrink-0">{skill.name}:</span>
            <span className="text-sm">[{'▓'.repeat(skill.level)}{'░'.repeat(10 - skill.level)}]</span>
            <span className="sm:ml-2 text-xs text-muted-foreground">{skill.details}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProjectsListOutput = () => (
  <div>
    <p>&gt; LOADING PROJECTS...</p>
    <div className="mt-2 text-primary">
        <p>Type the project name to see details (e.g., 'canteen_system').</p>
        <div className="mt-2 pl-2">
            <p>- canteen_system</p>
            <p>- library_management</p>
            <p>- dengue_forecast</p>
        </div>
    </div>
  </div>
);

const ConnectOutput = () => (
    <div>
        <p>&gt; ESTABLISHING CONNECTION...</p>
        <div className="mt-2 text-primary">
            <p>You can reach me via:</p>
            <div className="mt-2 space-y-1">
                <p><strong className="text-foreground">EMAIL:</strong> <a href="mailto:oyaon.sultan07@gmail.com" className="underline text-accent flicker">oyaon.sultan07@gmail.com</a></p>
                <p><strong className="text-foreground">LINKEDIN:</strong> <a href="https://linkedin.com/in/oyaon-sultan-29267127a" target="_blank" rel="noopener noreferrer" className="underline text-accent flicker">/in/oyaon-sultan-29267127a</a></p>
                <p><strong className="text-foreground">GITHUB:</strong> <a href="https://github.com/oyaon" target="_blank" rel="noopener noreferrer" className="underline text-accent flicker">/oyaon</a></p>
            </div>
        </div>
    </div>
);

const HelpOutput = () => (
  <div>
    <p>Available Commands:</p>
    <div className="mt-2 space-y-1">
      <p><span className="text-primary w-24 inline-block">whoami</span>-  Displays my professional profile.</p>
      <p><span className="text-primary w-24 inline-block">skills</span>-  Lists my technical abilities.</p>
      <p><span className="text-primary w-24 inline-block">projects</span>-  Shows my portfolio of work.</p>
      <p><span className="text-primary w-24 inline-block">connect</span>-  Provides ways to get in touch.</p>
      <p><span className="text-primary w-24 inline-block">clear</span>-  Clears the screen.</p>
    </div>
  </div>
);

const ProjectDetailOutput = ({ projectName }: { projectName: string }) => {
    const [details, setDetails] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const result = await getProjectDetails({ projectName });
                if (result) {
                    setDetails(result);
                } else {
                    setError(`Error: Project '${projectName}' not found or failed to load.`);
                }
            } catch (e: any) {
                setError(`Error: ${e.message}`);
                toast({
                    title: "AI Description Failed",
                    description: "Could not generate AI-powered project description. Please try again later.",
                    variant: "destructive",
                });
            }
        };
        fetchDetails();
    }, [projectName, toast]);

    if (error) return <div className="text-destructive">{error}</div>;
    if (!details) return <div>&gt; ACCESSING '{projectName}'...</div>;

    return (
        <div>
            <p>&gt; ACCESSING '{projectName}'...</p>
            <div className="mt-2 text-primary">
                <p><strong className="text-foreground">TITLE:</strong> {details.title}</p>
                <p><strong className="text-foreground">DESC:</strong> {details.description}</p>
                <p><strong className="text-foreground">TECH:</strong> {details.tech}</p>
                <p><strong className="text-foreground">LINKS:</strong>
                    {details.links.map((link: string, index: number) => (
                        <a key={index} href={link} target="_blank" rel="noopener noreferrer" className="ml-2 underline text-accent flicker">
                            [{link.includes('github') ? 'GitHub' : 'Live Demo'}]
                        </a>
                    ))}
                </p>
            </div>
        </div>
    );
};


export default function Home() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [input, setInput] = useState("");
  const [isBooting, setIsBooting] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [matrixMode, setMatrixMode] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, [isProcessing, isBooting]);

  useEffect(() => {
    terminalRef.current?.scrollTo(0, terminalRef.current.scrollHeight);
  }, [history]);

  const addHistory = useCallback((content: React.ReactNode) => {
    setHistory((prev) => [...prev, { id: `${Date.now()}-${prev.length}`, content }]);
  }, []);

  const handleCommand = useCallback(async (command: string) => {
    const cmd = command.toLowerCase().trim();
    addHistory(
      <div className="flex">
        <span className="text-primary">{PROMPT}</span>
        <span className="flex-1">{cmd}</span>
      </div>
    );

    setIsProcessing(true);
    await new Promise(res => setTimeout(res, 200)); // Simulate processing delay

    switch (cmd) {
      case 'help': addHistory(<HelpOutput />); break;
      case 'whoami': addHistory(<WhoamiOutput />); break;
      case 'skills': addHistory(<SkillsOutput />); break;
      case 'projects': addHistory(<ProjectsListOutput />); break;
      case 'canteen_system':
      case 'library_management':
      case 'dengue_forecast':
        addHistory(<ProjectDetailOutput projectName={cmd} />);
        break;
      case 'connect': addHistory(<ConnectOutput />); break;
      case 'clear': setHistory([]); break;
      case 'matrix': 
        setMatrixMode(true);
        addHistory(<div>&gt; Entering the Matrix... Type 'exit' to return.</div>);
        break;
      case 'exit':
        if(matrixMode) {
          setMatrixMode(false);
          addHistory(<div>&gt; Returned to SultanOS.</div>);
        } else {
          addHistory(<div>Command not found: {cmd}</div>);
        }
        break;
      case '': break;
      default:
        addHistory(<div>bash: command not found: {cmd}</div>);
        break;
    }
    setIsProcessing(false);
  }, [addHistory, matrixMode]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && !isProcessing) {
      handleCommand(input);
      setInput("");
    }
  };

  const bootSequence = [
    "INITIALIZING SultanOS v1.0...",
    "CONNECTING TO SERVER... [OK]",
    "LOADING PROFILE... [OK]",
    "",
    "Welcome, stranger.",
    "Type 'help' to begin your journey.",
    "",
  ];
  
  if (isBooting) {
    return <BootScreen lines={bootSequence} onComplete={() => setIsBooting(false)} />;
  }

  return (
    <div className="w-full h-screen p-2 md:p-4" onClick={() => inputRef.current?.focus()}>
      {matrixMode && <MatrixRain />}
      <div ref={terminalRef} className="w-full h-full overflow-y-auto font-mono text-sm md:text-base">
        {history.map((item) => (
          <div key={item.id} className="mb-2">{item.content}</div>
        ))}
        {!isProcessing && (
           <div className="flex">
              <span className="text-primary">{PROMPT}</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="bg-transparent border-none outline-none text-primary flex-1 pl-2"
                autoFocus
                disabled={isProcessing}
                spellCheck="false"
                autoComplete="off"
              />
               {!isProcessing && <span className="w-2 h-5 bg-primary cursor-blink" />}
            </div>
        )}
      </div>
    </div>
  );
}

const BootScreen = ({ lines, onComplete }: { lines: string[], onComplete: () => void }) => {
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  
  useEffect(() => {
    let lineIndex = 0;
    const intervalId = setInterval(() => {
      if (lineIndex < lines.length) {
        setVisibleLines(prev => [...prev, lines[lineIndex]]);
        lineIndex++;
      } else {
        clearInterval(intervalId);
        setTimeout(onComplete, 500);
      }
    }, 400);

    return () => clearInterval(intervalId);
  }, [lines, onComplete]);

  return (
    <div className="w-full h-screen p-4 font-mono text-sm md:text-base">
      {visibleLines.map((line, index) => (
        <p key={index}>{line}</p>
      ))}
      <span className="w-2 h-5 bg-primary cursor-blink" />
    </div>
  );
};
