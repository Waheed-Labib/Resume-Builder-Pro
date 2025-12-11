import { forwardRef } from 'react';
import type { Resume, Template } from '@/types/resume';
import { getTemplateById } from '@/data/templates';

interface ResumePreviewProps {
  resume: Resume;
}

export const ResumePreview = forwardRef<HTMLDivElement, ResumePreviewProps>(({ resume }, ref) => {
  const template = getTemplateById(resume.templateId);
  const colors = template?.colors || [resume.theme.primaryColor, resume.theme.textColor, resume.theme.backgroundColor];
  const layout = template?.layout || 'one-column';
  
  const primaryColor = colors[0];
  const textColor = colors[1];
  const bgColor = colors[2];

  if (layout === 'two-column') {
    return <TwoColumnLayout ref={ref} resume={resume} primaryColor={primaryColor} textColor={textColor} bgColor={bgColor} />;
  }
  
  if (layout === 'sidebar') {
    return <SidebarLayout ref={ref} resume={resume} primaryColor={primaryColor} textColor={textColor} bgColor={bgColor} />;
  }

  return <OneColumnLayout ref={ref} resume={resume} primaryColor={primaryColor} textColor={textColor} bgColor={bgColor} />;
});

ResumePreview.displayName = 'ResumePreview';

// One Column Layout
const OneColumnLayout = forwardRef<HTMLDivElement, { resume: Resume; primaryColor: string; textColor: string; bgColor: string }>(
  ({ resume, primaryColor, textColor, bgColor }, ref) => (
    <div
      ref={ref}
      className="shadow-2xl rounded-lg overflow-hidden mx-auto"
      style={{ 
        width: '210mm', 
        minHeight: '297mm',
        maxWidth: '100%',
        transform: 'scale(0.55)',
        transformOrigin: 'top center',
        backgroundColor: bgColor,
      }}
    >
      <div className="p-10">
        {/* Header */}
        <div className="text-center mb-8 pb-6 border-b-2" style={{ borderColor: primaryColor }}>
          {resume.personalInfo.photo && (
            <img src={resume.personalInfo.photo} alt="Profile" className="w-28 h-28 rounded-full mx-auto mb-4 object-cover border-4" style={{ borderColor: primaryColor }} />
          )}
          <h1 className="text-4xl font-bold mb-2" style={{ color: textColor }}>{resume.personalInfo.fullName || 'Your Name'}</h1>
          <p className="text-xl mb-3" style={{ color: primaryColor }}>{resume.personalInfo.title || 'Professional Title'}</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm" style={{ color: textColor }}>
            {resume.personalInfo.email && <span>✉ {resume.personalInfo.email}</span>}
            {resume.personalInfo.phone && <span>📞 {resume.personalInfo.phone}</span>}
            {resume.personalInfo.location && <span>📍 {resume.personalInfo.location}</span>}
          </div>
        </div>

        {/* Summary */}
        {resume.summary && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-3 uppercase tracking-wider pb-2 border-b" style={{ color: primaryColor, borderColor: primaryColor + '40' }}>Professional Summary</h2>
            <p className="text-sm leading-relaxed" style={{ color: textColor }}>{resume.summary}</p>
          </div>
        )}

        {/* Experience */}
        {resume.experience.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 uppercase tracking-wider pb-2 border-b" style={{ color: primaryColor, borderColor: primaryColor + '40' }}>Work Experience</h2>
            <div className="space-y-5">
              {resume.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start mb-1">
                    <div>
                      <h3 className="text-lg font-semibold" style={{ color: textColor }}>{exp.position}</h3>
                      <p className="font-medium" style={{ color: primaryColor }}>{exp.company}{exp.location && ` • ${exp.location}`}</p>
                    </div>
                    <p className="text-sm font-medium" style={{ color: textColor + 'aa' }}>{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</p>
                  </div>
                  {exp.description && <p className="text-sm mt-2 leading-relaxed" style={{ color: textColor + 'cc' }}>{exp.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {resume.education.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 uppercase tracking-wider pb-2 border-b" style={{ color: primaryColor, borderColor: primaryColor + '40' }}>Education</h2>
            <div className="space-y-4">
              {resume.education.map((edu) => (
                <div key={edu.id} className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold" style={{ color: textColor }}>{edu.degree}{edu.field && ` in ${edu.field}`}</h3>
                    <p className="font-medium" style={{ color: primaryColor }}>{edu.institution}</p>
                    {edu.gpa && <p className="text-sm" style={{ color: textColor + 'aa' }}>GPA: {edu.gpa}</p>}
                  </div>
                  <p className="text-sm font-medium" style={{ color: textColor + 'aa' }}>{edu.startDate} - {edu.endDate}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {resume.skills.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 uppercase tracking-wider pb-2 border-b" style={{ color: primaryColor, borderColor: primaryColor + '40' }}>Skills</h2>
            <div className="flex flex-wrap gap-2">
              {resume.skills.map((skill) => (
                <span key={skill.id} className="px-4 py-1.5 rounded-full text-sm font-medium" style={{ backgroundColor: primaryColor + '20', color: primaryColor }}>{skill.name}</span>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {resume.projects.length > 0 && (
          <div>
            <h2 className="text-xl font-bold mb-4 uppercase tracking-wider pb-2 border-b" style={{ color: primaryColor, borderColor: primaryColor + '40' }}>Projects</h2>
            <div className="space-y-4">
              {resume.projects.map((project) => (
                <div key={project.id}>
                  <h3 className="text-lg font-semibold" style={{ color: textColor }}>{project.name}</h3>
                  {project.link && <a href={project.link} className="text-sm underline" style={{ color: primaryColor }}>{project.link}</a>}
                  <p className="text-sm mt-1 leading-relaxed" style={{ color: textColor + 'cc' }}>{project.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
);
OneColumnLayout.displayName = 'OneColumnLayout';

// Two Column Layout
const TwoColumnLayout = forwardRef<HTMLDivElement, { resume: Resume; primaryColor: string; textColor: string; bgColor: string }>(
  ({ resume, primaryColor, textColor, bgColor }, ref) => (
    <div
      ref={ref}
      className="shadow-2xl rounded-lg overflow-hidden mx-auto"
      style={{ 
        width: '210mm', 
        minHeight: '297mm',
        maxWidth: '100%',
        transform: 'scale(0.55)',
        transformOrigin: 'top center',
        backgroundColor: bgColor,
      }}
    >
      <div className="flex h-full">
        {/* Left Column - Main Content */}
        <div className="flex-1 p-8">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold mb-1" style={{ color: textColor }}>{resume.personalInfo.fullName || 'Your Name'}</h1>
            <p className="text-lg font-medium" style={{ color: primaryColor }}>{resume.personalInfo.title || 'Professional Title'}</p>
          </div>

          {/* Summary */}
          {resume.summary && (
            <div className="mb-6">
              <h2 className="text-lg font-bold mb-2 uppercase tracking-wide flex items-center gap-2" style={{ color: primaryColor }}>
                <span className="w-6 h-0.5" style={{ backgroundColor: primaryColor }}></span>About Me
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: textColor }}>{resume.summary}</p>
            </div>
          )}

          {/* Experience */}
          {resume.experience.length > 0 && (
            <div className="mb-6">
              <h2 className="text-lg font-bold mb-3 uppercase tracking-wide flex items-center gap-2" style={{ color: primaryColor }}>
                <span className="w-6 h-0.5" style={{ backgroundColor: primaryColor }}></span>Experience
              </h2>
              <div className="space-y-4">
                {resume.experience.map((exp) => (
                  <div key={exp.id} className="relative pl-4 border-l-2" style={{ borderColor: primaryColor + '40' }}>
                    <div className="absolute -left-1.5 top-1 w-3 h-3 rounded-full" style={{ backgroundColor: primaryColor }}></div>
                    <h3 className="font-semibold" style={{ color: textColor }}>{exp.position}</h3>
                    <p className="text-sm font-medium" style={{ color: primaryColor }}>{exp.company}</p>
                    <p className="text-xs mb-1" style={{ color: textColor + '99' }}>{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</p>
                    {exp.description && <p className="text-sm" style={{ color: textColor + 'cc' }}>{exp.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {resume.projects.length > 0 && (
            <div>
              <h2 className="text-lg font-bold mb-3 uppercase tracking-wide flex items-center gap-2" style={{ color: primaryColor }}>
                <span className="w-6 h-0.5" style={{ backgroundColor: primaryColor }}></span>Projects
              </h2>
              <div className="space-y-3">
                {resume.projects.map((project) => (
                  <div key={project.id}>
                    <h3 className="font-semibold" style={{ color: textColor }}>{project.name}</h3>
                    <p className="text-sm" style={{ color: textColor + 'cc' }}>{project.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Sidebar */}
        <div className="w-64 p-6" style={{ backgroundColor: primaryColor + '10' }}>
          {/* Photo */}
          {resume.personalInfo.photo && (
            <div className="mb-6 text-center">
              <img src={resume.personalInfo.photo} alt="Profile" className="w-32 h-32 rounded-full mx-auto object-cover border-4" style={{ borderColor: primaryColor }} />
            </div>
          )}

          {/* Contact */}
          <div className="mb-6">
            <h3 className="text-sm font-bold mb-3 uppercase tracking-wide" style={{ color: primaryColor }}>Contact</h3>
            <div className="space-y-2 text-sm" style={{ color: textColor }}>
              {resume.personalInfo.email && <p className="break-all">✉ {resume.personalInfo.email}</p>}
              {resume.personalInfo.phone && <p>📞 {resume.personalInfo.phone}</p>}
              {resume.personalInfo.location && <p>📍 {resume.personalInfo.location}</p>}
            </div>
          </div>

          {/* Skills */}
          {resume.skills.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-bold mb-3 uppercase tracking-wide" style={{ color: primaryColor }}>Skills</h3>
              <div className="flex flex-wrap gap-1.5">
                {resume.skills.map((skill) => (
                  <span key={skill.id} className="px-2 py-1 rounded text-xs font-medium" style={{ backgroundColor: primaryColor + '25', color: textColor }}>{skill.name}</span>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {resume.education.length > 0 && (
            <div>
              <h3 className="text-sm font-bold mb-3 uppercase tracking-wide" style={{ color: primaryColor }}>Education</h3>
              <div className="space-y-3">
                {resume.education.map((edu) => (
                  <div key={edu.id} className="text-sm">
                    <p className="font-semibold" style={{ color: textColor }}>{edu.degree}</p>
                    <p style={{ color: primaryColor }}>{edu.institution}</p>
                    <p className="text-xs" style={{ color: textColor + '99' }}>{edu.startDate} - {edu.endDate}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
);
TwoColumnLayout.displayName = 'TwoColumnLayout';

// Sidebar Layout
const SidebarLayout = forwardRef<HTMLDivElement, { resume: Resume; primaryColor: string; textColor: string; bgColor: string }>(
  ({ resume, primaryColor, textColor, bgColor }, ref) => (
    <div
      ref={ref}
      className="shadow-2xl rounded-lg overflow-hidden mx-auto"
      style={{ 
        width: '210mm', 
        minHeight: '297mm',
        maxWidth: '100%',
        transform: 'scale(0.55)',
        transformOrigin: 'top center',
      }}
    >
      <div className="flex h-full">
        {/* Left Sidebar */}
        <div className="w-72 p-6 text-white" style={{ backgroundColor: primaryColor }}>
          {/* Photo */}
          {resume.personalInfo.photo && (
            <div className="mb-6 text-center">
              <img src={resume.personalInfo.photo} alt="Profile" className="w-36 h-36 rounded-full mx-auto object-cover border-4 border-white/30" />
            </div>
          )}

          {/* Name & Title */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold mb-1 text-white">{resume.personalInfo.fullName || 'Your Name'}</h1>
            <p className="text-sm opacity-90">{resume.personalInfo.title || 'Professional Title'}</p>
          </div>

          {/* Contact */}
          <div className="mb-6">
            <h3 className="text-xs font-bold mb-3 uppercase tracking-widest border-b border-white/30 pb-2">Contact</h3>
            <div className="space-y-2 text-sm opacity-90">
              {resume.personalInfo.email && <p className="break-all text-xs">✉ {resume.personalInfo.email}</p>}
              {resume.personalInfo.phone && <p className="text-xs">📞 {resume.personalInfo.phone}</p>}
              {resume.personalInfo.location && <p className="text-xs">📍 {resume.personalInfo.location}</p>}
            </div>
          </div>

          {/* Skills */}
          {resume.skills.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xs font-bold mb-3 uppercase tracking-widest border-b border-white/30 pb-2">Skills</h3>
              <div className="space-y-2">
                {resume.skills.map((skill) => (
                  <div key={skill.id} className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 rounded-full bg-white/20">
                      <div className="h-full rounded-full bg-white/80" style={{ width: '80%' }}></div>
                    </div>
                    <span className="text-xs w-20 text-right">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {resume.education.length > 0 && (
            <div>
              <h3 className="text-xs font-bold mb-3 uppercase tracking-widest border-b border-white/30 pb-2">Education</h3>
              <div className="space-y-3">
                {resume.education.map((edu) => (
                  <div key={edu.id} className="text-xs">
                    <p className="font-semibold">{edu.degree}</p>
                    <p className="opacity-90">{edu.institution}</p>
                    <p className="opacity-70 text-xs">{edu.startDate} - {edu.endDate}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8" style={{ backgroundColor: bgColor }}>
          {/* Summary */}
          {resume.summary && (
            <div className="mb-8">
              <h2 className="text-lg font-bold mb-3 uppercase tracking-wide pb-2 border-b-2" style={{ color: primaryColor, borderColor: primaryColor }}>Profile</h2>
              <p className="text-sm leading-relaxed" style={{ color: textColor }}>{resume.summary}</p>
            </div>
          )}

          {/* Experience */}
          {resume.experience.length > 0 && (
            <div className="mb-8">
              <h2 className="text-lg font-bold mb-4 uppercase tracking-wide pb-2 border-b-2" style={{ color: primaryColor, borderColor: primaryColor }}>Work Experience</h2>
              <div className="space-y-5">
                {resume.experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold" style={{ color: textColor }}>{exp.position}</h3>
                        <p className="font-medium" style={{ color: primaryColor }}>{exp.company}</p>
                      </div>
                      <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: primaryColor + '15', color: primaryColor }}>{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                    </div>
                    {exp.description && <p className="text-sm mt-2 leading-relaxed" style={{ color: textColor + 'bb' }}>{exp.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {resume.projects.length > 0 && (
            <div>
              <h2 className="text-lg font-bold mb-4 uppercase tracking-wide pb-2 border-b-2" style={{ color: primaryColor, borderColor: primaryColor }}>Projects</h2>
              <div className="space-y-4">
                {resume.projects.map((project) => (
                  <div key={project.id}>
                    <h3 className="font-bold" style={{ color: textColor }}>{project.name}</h3>
                    {project.link && <a href={project.link} className="text-xs underline" style={{ color: primaryColor }}>{project.link}</a>}
                    <p className="text-sm mt-1" style={{ color: textColor + 'bb' }}>{project.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
);
SidebarLayout.displayName = 'SidebarLayout';
