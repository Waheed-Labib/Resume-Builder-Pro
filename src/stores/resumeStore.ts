import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Resume, ResumeVersion, ResumeTheme, PersonalInfo, Experience, Education, Skill, Project, CustomSection } from '@/types/resume';

const defaultTheme: ResumeTheme = {
  id: 'default',
  name: 'Professional',
  primaryColor: '#0d6e6e',
  secondaryColor: '#f0f4f8',
  accentColor: '#e07b4c',
  backgroundColor: '#ffffff',
  textColor: '#1a2b3c',
  headingColor: '#0d6e6e',
  fontFamily: 'Inter',
  headingFont: 'Plus Jakarta Sans',
  fontSize: 'medium',
  spacing: 'normal',
  borderRadius: 'small',
};

const defaultPersonalInfo: PersonalInfo = {
  fullName: '',
  email: '',
  phone: '',
  location: '',
  title: '',
  website: '',
  linkedin: '',
  github: '',
};

const createEmptyResume = (userId: string, templateId: string = 'professional-1'): Resume => ({
  id: crypto.randomUUID(),
  name: 'Untitled Resume',
  templateId,
  personalInfo: defaultPersonalInfo,
  summary: '',
  experience: [],
  education: [],
  skills: [],
  projects: [],
  customSections: [],
  theme: defaultTheme,
  sectionOrder: ['summary', 'experience', 'education', 'skills', 'projects'],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
});

interface ResumeState {
  resumes: Record<string, Resume[]>; // userId -> resumes
  versions: Record<string, ResumeVersion[]>; // resumeId -> versions
  currentResumeId: string | null;
  savedThemes: ResumeTheme[];
  autoSaveEnabled: boolean;
  
  // Resume CRUD
  createResume: (userId: string, templateId?: string) => Resume;
  getResumes: (userId: string) => Resume[];
  getResume: (resumeId: string) => Resume | null;
  updateResume: (resumeId: string, updates: Partial<Resume>) => void;
  deleteResume: (userId: string, resumeId: string) => void;
  duplicateResume: (userId: string, resumeId: string) => Resume | null;
  
  // Current resume
  setCurrentResume: (resumeId: string | null) => void;
  
  // Personal Info
  updatePersonalInfo: (resumeId: string, info: Partial<PersonalInfo>) => void;
  
  // Summary
  updateSummary: (resumeId: string, summary: string) => void;
  
  // Experience
  addExperience: (resumeId: string, experience: Omit<Experience, 'id'>) => void;
  updateExperience: (resumeId: string, experienceId: string, updates: Partial<Experience>) => void;
  deleteExperience: (resumeId: string, experienceId: string) => void;
  reorderExperience: (resumeId: string, experienceIds: string[]) => void;
  
  // Education
  addEducation: (resumeId: string, education: Omit<Education, 'id'>) => void;
  updateEducation: (resumeId: string, educationId: string, updates: Partial<Education>) => void;
  deleteEducation: (resumeId: string, educationId: string) => void;
  reorderEducation: (resumeId: string, educationIds: string[]) => void;
  
  // Skills
  addSkill: (resumeId: string, skill: Omit<Skill, 'id'>) => void;
  updateSkill: (resumeId: string, skillId: string, updates: Partial<Skill>) => void;
  deleteSkill: (resumeId: string, skillId: string) => void;
  reorderSkills: (resumeId: string, skillIds: string[]) => void;
  
  // Projects
  addProject: (resumeId: string, project: Omit<Project, 'id'>) => void;
  updateProject: (resumeId: string, projectId: string, updates: Partial<Project>) => void;
  deleteProject: (resumeId: string, projectId: string) => void;
  reorderProjects: (resumeId: string, projectIds: string[]) => void;
  
  // Custom Sections
  addCustomSection: (resumeId: string, section: Omit<CustomSection, 'id' | 'items'>) => void;
  updateCustomSection: (resumeId: string, sectionId: string, updates: Partial<CustomSection>) => void;
  deleteCustomSection: (resumeId: string, sectionId: string) => void;
  
  // Theme
  updateTheme: (resumeId: string, theme: Partial<ResumeTheme>) => void;
  saveTheme: (theme: ResumeTheme) => void;
  deleteTheme: (themeId: string) => void;
  
  // Section Order
  updateSectionOrder: (resumeId: string, order: string[]) => void;
  
  // Template
  changeTemplate: (resumeId: string, templateId: string) => void;
  
  // Versions
  saveVersion: (resumeId: string, name: string) => void;
  getVersions: (resumeId: string) => ResumeVersion[];
  restoreVersion: (versionId: string) => void;
  deleteVersion: (versionId: string) => void;
}

export const useResumeStore = create<ResumeState>()(
  persist(
    (set, get) => ({
      resumes: {},
      versions: {},
      currentResumeId: null,
      savedThemes: [defaultTheme],
      autoSaveEnabled: true,

      createResume: (userId, templateId) => {
        const newResume = createEmptyResume(userId, templateId);
        set(state => ({
          resumes: {
            ...state.resumes,
            [userId]: [...(state.resumes[userId] || []), newResume],
          },
          currentResumeId: newResume.id,
        }));
        return newResume;
      },

      getResumes: (userId) => {
        return get().resumes[userId] || [];
      },

      getResume: (resumeId) => {
        const { resumes } = get();
        for (const userResumes of Object.values(resumes)) {
          const resume = userResumes.find(r => r.id === resumeId);
          if (resume) return resume;
        }
        return null;
      },

      updateResume: (resumeId, updates) => {
        set(state => {
          const newResumes = { ...state.resumes };
          for (const userId in newResumes) {
            newResumes[userId] = newResumes[userId].map(r => 
              r.id === resumeId 
                ? { ...r, ...updates, updatedAt: new Date().toISOString() }
                : r
            );
          }
          return { resumes: newResumes };
        });
      },

      deleteResume: (userId, resumeId) => {
        set(state => ({
          resumes: {
            ...state.resumes,
            [userId]: (state.resumes[userId] || []).filter(r => r.id !== resumeId),
          },
          currentResumeId: state.currentResumeId === resumeId ? null : state.currentResumeId,
        }));
      },

      duplicateResume: (userId, resumeId) => {
        const resume = get().getResume(resumeId);
        if (!resume) return null;
        
        const duplicate: Resume = {
          ...resume,
          id: crypto.randomUUID(),
          name: `${resume.name} (Copy)`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        
        set(state => ({
          resumes: {
            ...state.resumes,
            [userId]: [...(state.resumes[userId] || []), duplicate],
          },
        }));
        
        return duplicate;
      },

      setCurrentResume: (resumeId) => {
        set({ currentResumeId: resumeId });
      },

      updatePersonalInfo: (resumeId, info) => {
        const resume = get().getResume(resumeId);
        if (!resume) return;
        get().updateResume(resumeId, {
          personalInfo: { ...resume.personalInfo, ...info },
        });
      },

      updateSummary: (resumeId, summary) => {
        get().updateResume(resumeId, { summary });
      },

      addExperience: (resumeId, experience) => {
        const resume = get().getResume(resumeId);
        if (!resume) return;
        get().updateResume(resumeId, {
          experience: [...resume.experience, { ...experience, id: crypto.randomUUID() }],
        });
      },

      updateExperience: (resumeId, experienceId, updates) => {
        const resume = get().getResume(resumeId);
        if (!resume) return;
        get().updateResume(resumeId, {
          experience: resume.experience.map(e => 
            e.id === experienceId ? { ...e, ...updates } : e
          ),
        });
      },

      deleteExperience: (resumeId, experienceId) => {
        const resume = get().getResume(resumeId);
        if (!resume) return;
        get().updateResume(resumeId, {
          experience: resume.experience.filter(e => e.id !== experienceId),
        });
      },

      reorderExperience: (resumeId, experienceIds) => {
        const resume = get().getResume(resumeId);
        if (!resume) return;
        const reordered = experienceIds
          .map(id => resume.experience.find(e => e.id === id))
          .filter(Boolean) as Experience[];
        get().updateResume(resumeId, { experience: reordered });
      },

      addEducation: (resumeId, education) => {
        const resume = get().getResume(resumeId);
        if (!resume) return;
        get().updateResume(resumeId, {
          education: [...resume.education, { ...education, id: crypto.randomUUID() }],
        });
      },

      updateEducation: (resumeId, educationId, updates) => {
        const resume = get().getResume(resumeId);
        if (!resume) return;
        get().updateResume(resumeId, {
          education: resume.education.map(e => 
            e.id === educationId ? { ...e, ...updates } : e
          ),
        });
      },

      deleteEducation: (resumeId, educationId) => {
        const resume = get().getResume(resumeId);
        if (!resume) return;
        get().updateResume(resumeId, {
          education: resume.education.filter(e => e.id !== educationId),
        });
      },

      reorderEducation: (resumeId, educationIds) => {
        const resume = get().getResume(resumeId);
        if (!resume) return;
        const reordered = educationIds
          .map(id => resume.education.find(e => e.id === id))
          .filter(Boolean) as Education[];
        get().updateResume(resumeId, { education: reordered });
      },

      addSkill: (resumeId, skill) => {
        const resume = get().getResume(resumeId);
        if (!resume) return;
        get().updateResume(resumeId, {
          skills: [...resume.skills, { ...skill, id: crypto.randomUUID() }],
        });
      },

      updateSkill: (resumeId, skillId, updates) => {
        const resume = get().getResume(resumeId);
        if (!resume) return;
        get().updateResume(resumeId, {
          skills: resume.skills.map(s => 
            s.id === skillId ? { ...s, ...updates } : s
          ),
        });
      },

      deleteSkill: (resumeId, skillId) => {
        const resume = get().getResume(resumeId);
        if (!resume) return;
        get().updateResume(resumeId, {
          skills: resume.skills.filter(s => s.id !== skillId),
        });
      },

      reorderSkills: (resumeId, skillIds) => {
        const resume = get().getResume(resumeId);
        if (!resume) return;
        const reordered = skillIds
          .map(id => resume.skills.find(s => s.id === id))
          .filter(Boolean) as Skill[];
        get().updateResume(resumeId, { skills: reordered });
      },

      addProject: (resumeId, project) => {
        const resume = get().getResume(resumeId);
        if (!resume) return;
        get().updateResume(resumeId, {
          projects: [...resume.projects, { ...project, id: crypto.randomUUID() }],
        });
      },

      updateProject: (resumeId, projectId, updates) => {
        const resume = get().getResume(resumeId);
        if (!resume) return;
        get().updateResume(resumeId, {
          projects: resume.projects.map(p => 
            p.id === projectId ? { ...p, ...updates } : p
          ),
        });
      },

      deleteProject: (resumeId, projectId) => {
        const resume = get().getResume(resumeId);
        if (!resume) return;
        get().updateResume(resumeId, {
          projects: resume.projects.filter(p => p.id !== projectId),
        });
      },

      reorderProjects: (resumeId, projectIds) => {
        const resume = get().getResume(resumeId);
        if (!resume) return;
        const reordered = projectIds
          .map(id => resume.projects.find(p => p.id === id))
          .filter(Boolean) as Project[];
        get().updateResume(resumeId, { projects: reordered });
      },

      addCustomSection: (resumeId, section) => {
        const resume = get().getResume(resumeId);
        if (!resume) return;
        const newSection: CustomSection = {
          ...section,
          id: crypto.randomUUID(),
          items: [],
        };
        get().updateResume(resumeId, {
          customSections: [...resume.customSections, newSection],
          sectionOrder: [...resume.sectionOrder, newSection.id],
        });
      },

      updateCustomSection: (resumeId, sectionId, updates) => {
        const resume = get().getResume(resumeId);
        if (!resume) return;
        get().updateResume(resumeId, {
          customSections: resume.customSections.map(s => 
            s.id === sectionId ? { ...s, ...updates } : s
          ),
        });
      },

      deleteCustomSection: (resumeId, sectionId) => {
        const resume = get().getResume(resumeId);
        if (!resume) return;
        get().updateResume(resumeId, {
          customSections: resume.customSections.filter(s => s.id !== sectionId),
          sectionOrder: resume.sectionOrder.filter(id => id !== sectionId),
        });
      },

      updateTheme: (resumeId, theme) => {
        const resume = get().getResume(resumeId);
        if (!resume) return;
        get().updateResume(resumeId, {
          theme: { ...resume.theme, ...theme },
        });
      },

      saveTheme: (theme) => {
        set(state => ({
          savedThemes: [...state.savedThemes.filter(t => t.id !== theme.id), theme],
        }));
      },

      deleteTheme: (themeId) => {
        if (themeId === 'default') return; // Can't delete default theme
        set(state => ({
          savedThemes: state.savedThemes.filter(t => t.id !== themeId),
        }));
      },

      updateSectionOrder: (resumeId, order) => {
        get().updateResume(resumeId, { sectionOrder: order });
      },

      changeTemplate: (resumeId, templateId) => {
        get().updateResume(resumeId, { templateId });
      },

      saveVersion: (resumeId, name) => {
        const resume = get().getResume(resumeId);
        if (!resume) return;
        
        const version: ResumeVersion = {
          id: crypto.randomUUID(),
          resumeId,
          name,
          data: { ...resume },
          createdAt: new Date().toISOString(),
        };
        
        set(state => ({
          versions: {
            ...state.versions,
            [resumeId]: [...(state.versions[resumeId] || []), version],
          },
        }));
      },

      getVersions: (resumeId) => {
        return get().versions[resumeId] || [];
      },

      restoreVersion: (versionId) => {
        const { versions } = get();
        for (const resumeVersions of Object.values(versions)) {
          const version = resumeVersions.find(v => v.id === versionId);
          if (version) {
            get().updateResume(version.resumeId, version.data);
            return;
          }
        }
      },

      deleteVersion: (versionId) => {
        set(state => {
          const newVersions = { ...state.versions };
          for (const resumeId in newVersions) {
            newVersions[resumeId] = newVersions[resumeId].filter(v => v.id !== versionId);
          }
          return { versions: newVersions };
        });
      },
    }),
    {
      name: 'resume-builder-data',
    }
  )
);
