import { Cloud, Settings, BarChart3, Database, Network, Code } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const skillCategories = [
  {
    icon: Cloud,
    title: "Cloud Platforms",
    color: "bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400",
    badgeColor: "bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300",
    skills: ["Azure", "AWS"]
  },
  {
    icon: Settings,
    title: "DevOps Tools",
    color: "bg-teal-100 dark:bg-teal-900 text-teal-600 dark:text-teal-400",
    badgeColor: "bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300",
    skills: ["Bitbucket", "Git", "Azure DevOps", "Jenkins"]
  },
  {
    icon: BarChart3,
    title: "Monitoring & Logging",
    color: "bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400",
    badgeColor: "bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300",
    skills: ["Splunk", "Dynatrace"]
  },
  {
    icon: Database,
    title: "Databases",
    color: "bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400",
    badgeColor: "bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300",
    skills: ["MySQL", "MariaDB"]
  },
  {
    icon: Network,
    title: "Networking",
    color: "bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400",
    badgeColor: "bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300",
    skills: ["Azure VNet", "Subnets", "Firewalls", "NSGs"]
  },
  {
    icon: Code,
    title: "Scripting & Automation",
    color: "bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400",
    badgeColor: "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300",
    skills: ["PowerShell", "Bash", "Python", "DNS Config"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-slate-50 dark:bg-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-slate-900 dark:text-white mb-12">
            Technical <span className="text-primary-600 dark:text-primary-400">Skills</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-center mb-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${category.color}`}>
                      <IconComponent className="text-xl w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className={`px-3 py-1 rounded-full text-sm font-medium ${category.badgeColor}`}
                      >
                        {skill}
                      </Badge>
                    ))}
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