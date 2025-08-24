import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ArrowRightLeft, Network, Terminal } from "lucide-react";

const blogPosts = [
  {
    title: "5 Lessons from Migrating MariaDB to MySQL in Azure",
    excerpt: "Key insights and best practices learned during a production database migration with zero downtime requirements...",
    date: "Dec 15, 2023",
    category: "Database",
    categoryColor: "bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300",
    icon: ArrowRightLeft,
    gradient: "from-green-400 to-blue-600"
  },
  {
    title: "How to Set Up Private Networking for Azure Databricks",
    excerpt: "A comprehensive guide to implementing secure, private connectivity for your Databricks workspace...",
    date: "Dec 8, 2023",
    category: "Networking",
    categoryColor: "bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300",
    icon: Network,
    gradient: "from-purple-400 to-indigo-600"
  },
  {
    title: "Automating SFTP Transfers with PowerShell",
    excerpt: "Learn how to create robust, scheduled file transfer scripts with error handling and monitoring integration...",
    date: "Nov 25, 2023",
    category: "Automation",
    categoryColor: "bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300",
    icon: Terminal,
    gradient: "from-orange-400 to-red-600"
  }
];

export default function Blog() {
  return (
    <section id="blog" className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-slate-900 dark:text-white mb-12">
            Latest <span className="text-primary-600 dark:text-primary-400">Blog Posts</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => {
              const IconComponent = post.icon;
              return (
                <article
                  key={index}
                  className="bg-slate-50 dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className={`h-48 bg-gradient-to-br ${post.gradient} flex items-center justify-center`}>
                    <IconComponent className="text-white text-4xl w-16 h-16" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <Badge
                        variant="secondary"
                        className={`px-3 py-1 rounded-full text-sm font-medium ${post.categoryColor}`}
                      >
                        {post.category}
                      </Badge>
                      <span className="text-slate-500 dark:text-slate-400 text-sm">
                        {post.date}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                      {post.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-4">
                      {post.excerpt}
                    </p>
                    <Button
                      variant="link"
                      className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium inline-flex items-center p-0"
                    >
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Button className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              <Terminal className="mr-2 h-5 w-5" />
              View All Posts
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}