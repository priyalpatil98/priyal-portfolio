import { Button } from "@/components/ui/button";
import { Download, Eye } from "lucide-react";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import AnimatedBackground from "@/components/ui/animated-background";
import TypingAnimation from "@/components/ui/typing-animation";

const typingTexts = [
  "Cloud & DevOps Engineer",
  "Azure Specialist",
  "Automation Expert",
  "Infrastructure Architect"
];

export default function Hero() {
  const { scrollToSection } = useSmoothScroll();

  const handleDownloadResume = () => {
    // This would link to the actual resume file
    window.open("/resume.pdf", "_blank");
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-50 to-teal-50 dark:from-slate-900 dark:to-slate-800"
    >
      <AnimatedBackground />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6">
            Hi, I'm{" "}
            <span className="text-primary-600 dark:text-primary-400">
              Priyal Patil
            </span>
          </h1>

          <div className="text-xl sm:text-2xl lg:text-3xl text-slate-700 dark:text-slate-300 mb-6 min-h-[2em]">
            <TypingAnimation texts={typingTexts} />
          </div>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 mb-4 font-medium">
            Automating the Cloud, One Pipeline at a Time
          </p>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-3xl mx-auto leading-relaxed">
            With hands-on experience in Azure and AWS, I design and implement
            robust CI/CD pipelines, optimize infrastructure, and drive
            efficiency through automation. I enjoy building scalable, secure,
            and well-monitored systems that empower businesses to innovate
            faster.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => scrollToSection("projects")}
              className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 text-base font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <Eye className="mr-2 h-5 w-5" />
              View My Work
            </Button>
            <Button
              variant="outline"
              onClick={handleDownloadResume}
              className="bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-primary-600 dark:text-primary-400 border-2 border-primary-600 dark:border-primary-400 px-8 py-3 text-base font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
