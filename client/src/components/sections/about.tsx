import { User } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-slate-900 dark:text-white mb-12">
            About <span className="text-primary-600 dark:text-primary-400">Me</span>
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                I'm a Cloud & DevOps Engineer with experience across cloud
                platforms, networking, observability, and automation. Over the
                years, I've worked with tools like Splunk, Bitbucket, Azure
                DevOps, and Jenkins, implementing solutions that streamline
                deployments and improve system reliability.
              </p>

              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                I've handled projects ranging from complex VNet configurations
                to end-to-end database migrations in Azure. I'm passionate about
                problem-solving, continuous improvement, and bridging the gap
                between development and operations.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-6">
                <div className="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                  <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                    3+
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Years Experience
                  </div>
                </div>
                <div className="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                  <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                    15+
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Projects Completed
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative mx-auto w-80 h-80 bg-gradient-to-br from-primary-100 to-teal-100 dark:from-primary-900 dark:to-teal-900 rounded-2xl flex items-center justify-center">
                <User className="w-24 h-24 text-primary-600 dark:text-primary-400 opacity-50" />
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-teal-500 rounded-full opacity-20 animate-pulse-slow"></div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary-500 rounded-full opacity-20 animate-bounce-slow"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}