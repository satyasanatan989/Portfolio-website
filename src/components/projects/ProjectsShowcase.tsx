import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, ExternalLink, Code2, Tag, AlertCircle } from 'lucide-react';
import { projects } from '../../data/profile';
import { ProjectItem } from '../../types';

const categories = ['All', 'Food Safety', 'Food Technology', 'Data Analytics', 'AI', 'Web Development'];

const ProjectsShowcase: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#040711]/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            PROJECTS & WORKFLOWS
          </h2>
          <p className="text-sm font-mono text-cyan-400">
            Food Technology, Food Safety, Data & AI Systems
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-cyan-500 text-black font-bold shadow-lg shadow-cyan-500/20'
                  : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project: ProjectItem) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl bg-[#0a1024] border border-cyan-500/20 p-6 flex flex-col justify-between hover:border-cyan-400/60 transition-all group shadow-xl shadow-cyan-950/20"
            >
              <div>
                {/* Status Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/30 text-[10px] font-mono text-cyan-300 font-bold">
                    {project.category}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold flex items-center gap-1 ${
                    project.status === 'Completed'
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-amber-500/20 text-amber-300'
                  }`}>
                    {project.status === 'In Development' && <AlertCircle className="w-3 h-3" />}
                    {project.status}
                  </span>
                </div>

                {/* Real Project Image Showcase */}
                <div className="h-44 rounded-xl overflow-hidden border border-white/10 mb-4 relative group/img bg-black/80">
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover object-center group-hover/img:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                      <Code2 className="w-8 h-8 text-cyan-400/70 mb-2" />
                      <span className="text-xs font-mono text-gray-300">{project.imagePlaceholderText}</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-80 group-hover/img:opacity-50 transition-opacity" />
                  <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-cyan-300">
                    <span className="truncate font-semibold">{project.imagePlaceholderText}</span>
                    {project.status === 'In Development' && (
                      <span className="shrink-0 text-amber-400 bg-amber-950/80 border border-amber-500/40 px-1.5 py-0.5 rounded">
                        DEV
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white font-heading group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Technologies Used */}
              <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-cyan-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProjectsShowcase;
