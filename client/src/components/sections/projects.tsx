import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Table, Database, Shield, Bot, Video } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Azure Databricks Private Networking POC",
    description: "Implemented Databricks workspace within a single VNet with private access to MySQL, SQL Server (VM), and Blob Storage. Configured NSGs, subnets, and firewall rules.",
    category: "cloud",
    tags: ["Azure", "Databricks", "VNet"],
    icon: Table,
    gradient: "from-blue-400 to-purple-600"
  },
  {
    id: 2,
    title: "MariaDB to MySQL Migration in Azure",
    description: "Migrated production MariaDB (EOL) to MySQL Flexible Server with internal DNS, replication, and minimal downtime.",
    category: "cloud",
    tags: ["MySQL", "MariaDB", "Migration"],
    icon: Database,
    gradient: "from-green-400 to-teal-600"
  },
  {
    id: 3,
    title: "Azure Sentinel Log Ingestion",
    description: "Designed pipeline to ingest logs from Azure App Services and Application Insights into Sentinel using Resource Graph queries.",
    category: "monitoring",
    tags: ["Azure Sentinel", "Log Analytics", "Security"],
    icon: Shield,
    gradient: "from-red-400 to-orange-600"
  },
  {
    id: 4,
    title: "SFTP Automation with PowerShell & WinSCP",
    description: "Created scheduled scripts for file upload/download with exception handling, JSON logging, and Azure Dashboard integration.",
    category: "automation",
    tags: ["PowerShell", "WinSCP", "Automation"],
    icon: Bot,
    gradient: "from-purple-400 to-indigo-600"
  },
  {
    id: 5,
    title: "Plex Media Server Setup",
    description: "Built a personal media server on a Synology NAS for streaming on Toshiba TV with VIDAA OS.",
    category: "personal",
    tags: ["Plex", "Synology", "NAS"],
    icon: Video,
    gradient: "from-yellow-400 to-red-600"
  }
];

const categories = [
  { id: "all", label: "All Projects" },
  { id: "cloud", label: "Cloud" },
  { id: "automation", label: "Automation" },
  { id: "monitoring", label: "Monitoring" },
  { id: "personal", label: "Personal" }
];

const categoryColors = {
  cloud: "blue",
  automation: "purple",
  monitoring: "red",
  personal: "yellow"
};

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects = projects.filter(
    project => activeFilter === "all" || project.category === activeFilter
  );

  return (
    <section id="projects" className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-slate-900 dark:text-white mb-12">
            Featured <span className="text-primary-600 dark:text-primary-400">Projects</span>
          </h2>

          {/* Project Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <Button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                variant={activeFilter === category.id ? "default" : "outline"}
                className={`px-6 py-2 font-medium transition-all ${
                  activeFilter === category.id
                    ? "bg-primary-600 text-white"
                    : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-primary-600 hover:text-white"
                }`}
              >
                {category.label}
              </Button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => {
              const IconComponent = project.icon;
              return (
                <div
                  key={project.id}
                  className="bg-slate-50 dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                    <IconComponent className="text-white text-4xl w-16 h-16" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <Badge
                        variant="secondary"
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          categoryColors[project.category as keyof typeof categoryColors] === "blue"
                            ? "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300"
                            : categoryColors[project.category as keyof typeof categoryColors] === "purple"
                            ? "bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300"
                            : categoryColors[project.category as keyof typeof categoryColors] === "red"
                            ? "bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300"
                            : "bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300"
                        }`}
                      >
                        {project.category.charAt(0).toUpperCase() + project.category.slice(1)}
                      </Badge>
                      <ExternalLink className="w-5 h-5 text-slate-400 hover:text-primary-600 cursor-pointer" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                      {project.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="px-2 py-1 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded text-xs"
                        >
                          {tag}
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