import { motion } from 'framer-motion';
import { useAuthStore } from '@/stores/authStore';
import { useResumeStore } from '@/stores/resumeStore';
import { Button } from '@/components/ui/button';
import { 
  Plus, 
  FileText, 
  Clock, 
  LayoutTemplate, 
  TrendingUp,
  Trash2,
  Edit3,
  Copy,
  MoreVertical
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';

interface DashboardPageProps {
  onNavigate: (page: 'dashboard' | 'templates' | 'editor' | 'settings') => void;
  onEditResume: (resumeId: string) => void;
}

export const DashboardPage = ({ onNavigate, onEditResume }: DashboardPageProps) => {
  const { currentSession } = useAuthStore();
  const { getResumes, createResume, deleteResume, duplicateResume, setCurrentResume } = useResumeStore();

  const resumes = currentSession ? getResumes(currentSession.userId) : [];

  const handleCreateResume = () => {
    if (!currentSession) return;
    const resume = createResume(currentSession.userId);
    setCurrentResume(resume.id);
    onNavigate('templates');
  };

  const handleEditResume = (resumeId: string) => {
    setCurrentResume(resumeId);
    onEditResume(resumeId);
  };

  const handleDuplicate = (resumeId: string) => {
    if (!currentSession) return;
    const duplicate = duplicateResume(currentSession.userId, resumeId);
    if (duplicate) {
      toast.success('Resume duplicated');
    }
  };

  const handleDelete = (resumeId: string) => {
    if (!currentSession) return;
    deleteResume(currentSession.userId, resumeId);
    toast.success('Resume deleted');
  };

  const stats = [
    { label: 'Total Resumes', value: resumes.length, icon: FileText, color: 'text-primary' },
    { label: 'Last Updated', value: resumes.length > 0 ? 'Today' : 'N/A', icon: Clock, color: 'text-accent' },
    { label: 'Templates Used', value: new Set(resumes.map(r => r.templateId)).size, icon: LayoutTemplate, color: 'text-success' },
  ];

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Welcome back, {currentSession?.username}!
        </h1>
        <p className="text-muted-foreground">
          Manage your resumes and create new ones with our professional templates.
        </p>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
      >
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-card border border-border rounded-xl p-5 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg bg-accent/50 flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap gap-4 mb-8"
      >
        <Button variant="gradient" size="lg" onClick={handleCreateResume}>
          <Plus className="w-4 h-4" />
          Create New Resume
        </Button>
        <Button variant="outline" size="lg" onClick={() => onNavigate('templates')}>
          <LayoutTemplate className="w-4 h-4" />
          Browse Templates
        </Button>
      </motion.div>

      {/* Recent Resumes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="text-xl font-semibold text-foreground mb-4">Your Resumes</h2>
        
        {resumes.length === 0 ? (
          <div className="bg-card border border-dashed border-border rounded-xl p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-accent/50 flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">No resumes yet</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Create your first resume to get started. Choose from our professional templates 
              and customize it to match your style.
            </p>
            <Button variant="gradient" onClick={handleCreateResume}>
              <Plus className="w-4 h-4" />
              Create Your First Resume
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {resumes.map((resume, i) => (
              <motion.div
                key={resume.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all duration-300"
              >
                {/* Thumbnail */}
                <div className="aspect-[3/4] bg-gradient-to-br from-accent/30 to-secondary relative overflow-hidden">
                  <div className="absolute inset-4 bg-card rounded-lg shadow-lg p-4">
                    <div className="h-3 w-1/2 bg-primary/20 rounded mb-2" />
                    <div className="h-2 w-3/4 bg-muted rounded mb-4" />
                    <div className="space-y-1.5">
                      {[...Array(4)].map((_, j) => (
                        <div key={j} className="h-1.5 bg-muted rounded" style={{ width: `${70 + Math.random() * 30}%` }} />
                      ))}
                    </div>
                  </div>
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-foreground/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <Button 
                      variant="secondary" 
                      size="sm"
                      onClick={() => handleEditResume(resume.id)}
                    >
                      <Edit3 className="w-4 h-4" />
                      Edit
                    </Button>
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-medium text-foreground truncate">{resume.name}</h3>
                      <p className="text-xs text-muted-foreground">
                        Updated {new Date(resume.updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="p-1 hover:bg-accent rounded transition-colors">
                          <MoreVertical className="w-4 h-4 text-muted-foreground" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEditResume(resume.id)}>
                          <Edit3 className="w-4 h-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDuplicate(resume.id)}>
                          <Copy className="w-4 h-4 mr-2" />
                          Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleDelete(resume.id)}
                          className="text-destructive"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Add New Card */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * resumes.length }}
              onClick={handleCreateResume}
              className="aspect-[3/4] bg-card border-2 border-dashed border-border rounded-xl hover:border-primary/50 hover:bg-accent/30 transition-all duration-300 flex flex-col items-center justify-center gap-3 text-muted-foreground hover:text-primary"
            >
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                <Plus className="w-6 h-6" />
              </div>
              <span className="font-medium">Add New Resume</span>
            </motion.button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
