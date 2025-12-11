import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useResumeStore } from '@/stores/resumeStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { ImageEditor } from './ImageEditor';
import { ResumePreview } from './ResumePreview';
import {
  Download, Eye, EyeOff, Plus, Trash2, Edit3,
  User, FileText, Briefcase, GraduationCap, Code, FolderOpen,
  Camera, X, ChevronDown, ChevronUp, ArrowLeft, GripVertical,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import type { Experience, Education, Project } from '@/types/resume';

interface ResumeEditorProps {
  resumeId: string;
  onBack: () => void;
}

export const ResumeEditor = ({ resumeId, onBack }: ResumeEditorProps) => {
  const { 
    getResume, updateResume, updatePersonalInfo, updateSummary, 
    addSkill, deleteSkill, 
    addExperience, updateExperience, deleteExperience,
    addEducation, updateEducation, deleteEducation,
    addProject, updateProject, deleteProject
  } = useResumeStore();
  const resume = getResume(resumeId);
  
  const [showPreview, setShowPreview] = useState(true);
  const [expandedSection, setExpandedSection] = useState<string>('personal');
  const [imageEditorOpen, setImageEditorOpen] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [editingExpId, setEditingExpId] = useState<string | null>(null);
  const [editingEduId, setEditingEduId] = useState<string | null>(null);
  const [editingProjId, setEditingProjId] = useState<string | null>(null);
  
  const previewRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!resume) {
    return (
      <div className="p-8 text-center">
        <p className="text-muted-foreground">Resume not found</p>
        <Button variant="outline" onClick={onBack} className="mt-4">
          <ArrowLeft className="w-4 h-4" /> Go Back
        </Button>
      </div>
    );
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        setImageEditorOpen(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageSave = (croppedImage: string) => {
    updatePersonalInfo(resumeId, { photo: croppedImage });
    setUploadedImage(null);
    toast.success('Photo updated');
  };

  const handleExportPDF = async () => {
    if (!previewRef.current) return;
    setIsExporting(true);
    try {
      const canvas = await html2canvas(previewRef.current, { scale: 2, useCORS: true });
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const ratio = pdfWidth / canvas.width;
      pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, canvas.width * ratio, canvas.height * ratio);
      pdf.save(`${resume.name.replace(/\s+/g, '_')}.pdf`);
      toast.success('PDF exported');
    } catch { toast.error('Export failed'); }
    finally { setIsExporting(false); }
  };

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      addSkill(resumeId, { name: newSkill.trim(), level: 'intermediate', category: 'General' });
      setNewSkill('');
    }
  };

  const handleAddExperience = () => {
    addExperience(resumeId, {
      company: '', position: '', location: '', startDate: '', endDate: '',
      current: false, description: '', highlights: []
    });
  };

  const handleAddEducation = () => {
    addEducation(resumeId, {
      institution: '', degree: '', field: '', location: '',
      startDate: '', endDate: '', highlights: []
    });
  };

  const handleAddProject = () => {
    addProject(resumeId, {
      name: '', description: '', technologies: [], startDate: ''
    });
  };

  return (
    <div className="h-screen flex flex-col">
      <header className="h-16 bg-card border-b border-border flex items-center justify-between px-4 lg:px-6 flex-shrink-0">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack}><ArrowLeft className="w-4 h-4" /></Button>
          <Input value={resume.name} onChange={(e) => updateResume(resumeId, { name: e.target.value })} className="w-48 font-medium" />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setShowPreview(!showPreview)} className="hidden lg:flex">
            {showPreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </Button>
          <Button variant="gradient" size="sm" onClick={handleExportPDF} disabled={isExporting}>
            <Download className="w-4 h-4" /> Export
          </Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <div className={cn("flex-1 overflow-y-auto bg-background p-4 lg:p-6", showPreview ? "lg:w-1/2" : "w-full")}>
          <div className="max-w-2xl mx-auto space-y-4">
            {/* Personal Info */}
            <Section title="Personal Info" icon={User} expanded={expandedSection === 'personal'} onToggle={() => setExpandedSection(expandedSection === 'personal' ? '' : 'personal')}>
              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-16 h-16 rounded-full bg-accent flex items-center justify-center overflow-hidden cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                  {resume.personalInfo.photo ? <img src={resume.personalInfo.photo} alt="" className="w-full h-full object-cover" /> : <Camera className="w-5 h-5 text-muted-foreground" />}
                </div>
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Input placeholder="Full Name" value={resume.personalInfo.fullName} onChange={(e) => updatePersonalInfo(resumeId, { fullName: e.target.value })} />
                <Input placeholder="Title" value={resume.personalInfo.title} onChange={(e) => updatePersonalInfo(resumeId, { title: e.target.value })} />
                <Input placeholder="Email" value={resume.personalInfo.email} onChange={(e) => updatePersonalInfo(resumeId, { email: e.target.value })} />
                <Input placeholder="Phone" value={resume.personalInfo.phone} onChange={(e) => updatePersonalInfo(resumeId, { phone: e.target.value })} />
                <Input placeholder="Location" value={resume.personalInfo.location} onChange={(e) => updatePersonalInfo(resumeId, { location: e.target.value })} />
              </div>
            </Section>

            {/* Summary */}
            <Section title="Summary" icon={FileText} expanded={expandedSection === 'summary'} onToggle={() => setExpandedSection(expandedSection === 'summary' ? '' : 'summary')}>
              <Textarea value={resume.summary} onChange={(e) => updateSummary(resumeId, e.target.value)} placeholder="Professional summary..." rows={4} />
            </Section>

            {/* Experience */}
            <Section 
              title="Experience" 
              icon={Briefcase} 
              expanded={expandedSection === 'experience'} 
              onToggle={() => setExpandedSection(expandedSection === 'experience' ? '' : 'experience')}
              action={<Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); handleAddExperience(); }}><Plus className="w-4 h-4" /></Button>}
            >
              {resume.experience.length === 0 ? (
                <div className="text-center py-6 text-muted-foreground">
                  <Briefcase className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No experience added</p>
                  <Button variant="outline" size="sm" className="mt-2" onClick={handleAddExperience}><Plus className="w-4 h-4" /> Add</Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {resume.experience.map((exp) => (
                    <div key={exp.id} className="bg-accent/30 rounded-lg overflow-hidden">
                      <div className="flex items-center gap-2 p-3">
                        <GripVertical className="w-4 h-4 text-muted-foreground" />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{exp.position || 'Position'}</p>
                          <p className="text-xs text-muted-foreground truncate">{exp.company || 'Company'}</p>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => setEditingExpId(editingExpId === exp.id ? null : exp.id)}><Edit3 className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="sm" className="text-destructive" onClick={() => deleteExperience(resumeId, exp.id)}><Trash2 className="w-4 h-4" /></Button>
                      </div>
                      <AnimatePresence>
                        {editingExpId === exp.id && (
                          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                            <div className="p-4 pt-0 border-t border-border space-y-3">
                              <div className="grid grid-cols-2 gap-3">
                                <div><Label className="text-xs">Position</Label><Input value={exp.position} onChange={(e) => updateExperience(resumeId, exp.id, { position: e.target.value })} /></div>
                                <div><Label className="text-xs">Company</Label><Input value={exp.company} onChange={(e) => updateExperience(resumeId, exp.id, { company: e.target.value })} /></div>
                                <div><Label className="text-xs">Location</Label><Input value={exp.location} onChange={(e) => updateExperience(resumeId, exp.id, { location: e.target.value })} /></div>
                                <div><Label className="text-xs">Start Date</Label><Input type="month" value={exp.startDate} onChange={(e) => updateExperience(resumeId, exp.id, { startDate: e.target.value })} /></div>
                                <div><Label className="text-xs">End Date</Label><Input type="month" value={exp.endDate} onChange={(e) => updateExperience(resumeId, exp.id, { endDate: e.target.value })} disabled={exp.current} /></div>
                                <div className="flex items-center gap-2 pt-5"><Switch checked={exp.current} onCheckedChange={(c) => updateExperience(resumeId, exp.id, { current: c })} /><Label className="text-xs">Current</Label></div>
                              </div>
                              <div><Label className="text-xs">Description</Label><Textarea value={exp.description} onChange={(e) => updateExperience(resumeId, exp.id, { description: e.target.value })} rows={3} /></div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              )}
            </Section>

            {/* Education */}
            <Section 
              title="Education" 
              icon={GraduationCap} 
              expanded={expandedSection === 'education'} 
              onToggle={() => setExpandedSection(expandedSection === 'education' ? '' : 'education')}
              action={<Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); handleAddEducation(); }}><Plus className="w-4 h-4" /></Button>}
            >
              {resume.education.length === 0 ? (
                <div className="text-center py-6 text-muted-foreground">
                  <GraduationCap className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No education added</p>
                  <Button variant="outline" size="sm" className="mt-2" onClick={handleAddEducation}><Plus className="w-4 h-4" /> Add</Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {resume.education.map((edu) => (
                    <div key={edu.id} className="bg-accent/30 rounded-lg overflow-hidden">
                      <div className="flex items-center gap-2 p-3">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{edu.degree || 'Degree'}</p>
                          <p className="text-xs text-muted-foreground truncate">{edu.institution || 'Institution'}</p>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => setEditingEduId(editingEduId === edu.id ? null : edu.id)}><Edit3 className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="sm" className="text-destructive" onClick={() => deleteEducation(resumeId, edu.id)}><Trash2 className="w-4 h-4" /></Button>
                      </div>
                      <AnimatePresence>
                        {editingEduId === edu.id && (
                          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                            <div className="p-4 pt-0 border-t border-border space-y-3">
                              <div className="grid grid-cols-2 gap-3">
                                <div><Label className="text-xs">Degree</Label><Input value={edu.degree} onChange={(e) => updateEducation(resumeId, edu.id, { degree: e.target.value })} /></div>
                                <div><Label className="text-xs">Field</Label><Input value={edu.field} onChange={(e) => updateEducation(resumeId, edu.id, { field: e.target.value })} /></div>
                                <div><Label className="text-xs">Institution</Label><Input value={edu.institution} onChange={(e) => updateEducation(resumeId, edu.id, { institution: e.target.value })} /></div>
                                <div><Label className="text-xs">GPA</Label><Input value={edu.gpa || ''} onChange={(e) => updateEducation(resumeId, edu.id, { gpa: e.target.value })} /></div>
                                <div><Label className="text-xs">Start Date</Label><Input type="month" value={edu.startDate} onChange={(e) => updateEducation(resumeId, edu.id, { startDate: e.target.value })} /></div>
                                <div><Label className="text-xs">End Date</Label><Input type="month" value={edu.endDate} onChange={(e) => updateEducation(resumeId, edu.id, { endDate: e.target.value })} /></div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              )}
            </Section>

            {/* Skills */}
            <Section title="Skills" icon={Code} expanded={expandedSection === 'skills'} onToggle={() => setExpandedSection(expandedSection === 'skills' ? '' : 'skills')}>
              <div className="flex gap-2 mb-3">
                <Input value={newSkill} onChange={(e) => setNewSkill(e.target.value)} placeholder="Add skill..." onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()} />
                <Button onClick={handleAddSkill}><Plus className="w-4 h-4" /></Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {resume.skills.map((s) => (
                  <Badge key={s.id} variant="secondary" className="gap-1">{s.name}<button onClick={() => deleteSkill(resumeId, s.id)}><X className="w-3 h-3" /></button></Badge>
                ))}
              </div>
            </Section>

            {/* Projects */}
            <Section 
              title="Projects" 
              icon={FolderOpen} 
              expanded={expandedSection === 'projects'} 
              onToggle={() => setExpandedSection(expandedSection === 'projects' ? '' : 'projects')}
              action={<Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); handleAddProject(); }}><Plus className="w-4 h-4" /></Button>}
            >
              {resume.projects.length === 0 ? (
                <div className="text-center py-6 text-muted-foreground">
                  <FolderOpen className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No projects added</p>
                  <Button variant="outline" size="sm" className="mt-2" onClick={handleAddProject}><Plus className="w-4 h-4" /> Add</Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {resume.projects.map((proj) => (
                    <div key={proj.id} className="bg-accent/30 rounded-lg overflow-hidden">
                      <div className="flex items-center gap-2 p-3">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{proj.name || 'Project Name'}</p>
                          <p className="text-xs text-muted-foreground truncate">{proj.description || 'Description'}</p>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => setEditingProjId(editingProjId === proj.id ? null : proj.id)}><Edit3 className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="sm" className="text-destructive" onClick={() => deleteProject(resumeId, proj.id)}><Trash2 className="w-4 h-4" /></Button>
                      </div>
                      <AnimatePresence>
                        {editingProjId === proj.id && (
                          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                            <div className="p-4 pt-0 border-t border-border space-y-3">
                              <div className="grid grid-cols-2 gap-3">
                                <div><Label className="text-xs">Name</Label><Input value={proj.name} onChange={(e) => updateProject(resumeId, proj.id, { name: e.target.value })} /></div>
                                <div><Label className="text-xs">Link</Label><Input value={proj.link || ''} onChange={(e) => updateProject(resumeId, proj.id, { link: e.target.value })} /></div>
                              </div>
                              <div><Label className="text-xs">Description</Label><Textarea value={proj.description} onChange={(e) => updateProject(resumeId, proj.id, { description: e.target.value })} rows={3} /></div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              )}
            </Section>
          </div>
        </div>

        {showPreview && (
          <div className="hidden lg:block lg:w-1/2 bg-muted/50 border-l border-border overflow-auto p-6">
            <ResumePreview ref={previewRef} resume={resume} />
          </div>
        )}
      </div>

      {uploadedImage && (
        <ImageEditor open={imageEditorOpen} onClose={() => { setImageEditorOpen(false); setUploadedImage(null); }} imageSrc={uploadedImage} onSave={handleImageSave} />
      )}
    </div>
  );
};

interface SectionProps {
  title: string;
  icon: React.ElementType;
  expanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  action?: React.ReactNode;
}

const Section = ({ title, icon: Icon, expanded, onToggle, children, action }: SectionProps) => (
  <div className="bg-card border border-border rounded-xl overflow-hidden">
    <button onClick={onToggle} className="w-full flex items-center justify-between p-4 hover:bg-accent/50">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center"><Icon className="w-4 h-4 text-primary" /></div>
        <span className="font-medium">{title}</span>
      </div>
      <div className="flex items-center gap-2">
        {action}
        {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </div>
    </button>
    <AnimatePresence>
      {expanded && (
        <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
          <div className="p-4 pt-0 border-t border-border">{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);
