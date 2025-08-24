import { Cloud, Settings } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const experiences = [
  {
    title: "Cloud & DevOps Engineer",
    period: "2022 - Present",
    description: "Hands-on experience with Azure/AWS, infrastructure automation, Splunk dashboards, DNS configuration, and application support. Led multiple migration projects and automation initiatives that improved deployment efficiency by 40%.",
    skills: ["Azure", "AWS", "Splunk", "CI/CD"],
    icon: Cloud,
    color: "bg-primary-600 dark:bg-primary-400"
  },
  {
    title: "Application Support Engineer",
    period: "2020 - 2022",
    description: "Supported production environments, optimized deployments, implemented monitoring solutions, and improved incident resolution times by 35%. Collaborated with development teams to ensure smooth application lifecycle management.",
    skills: ["Production Support", "Monitoring", "Incident Management", "Optimization"],
    icon: Settings,
    color: "bg-teal-600 dark:bg-teal-400"
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-slate-50 dark:bg-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-slate-900 dark:text-white mb-12">
            Professional <span className="text-primary-600 dark:text-primary-400">Experience</span>
          </h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-primary-600 dark:bg-primary-400"></div>

            {experiences.map((experience, index) => {
              const IconComponent = experience.icon;
              return (
                <div key={index} className="relative flex items-start mb-12 last:mb-0">
                  <div className={`absolute left-0 w-8 h-8 ${experience.color} rounded-full flex items-center justify-center`}>
                    <IconComponent className="w-4 h-4 text-white" />
                  </div>
                  <div className="ml-12 bg-white dark:bg-slate-900 p-6 rounded-xl shadow-lg">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-3">
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                        {experience.title}
                      </h3>
                      <span className={`font-medium ${
                        index === 0 
                          ? "text-primary-600 dark:text-primary-400" 
                          : "text-teal-600 dark:text-teal-400"
                      }`}>
                        {experience.period}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 mb-4">
                      {experience.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {experience.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className={`px-3 py-1 rounded-full text-sm ${
                            index === 0
                              ? "bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300"
                              : "bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300"
                          }`}
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}