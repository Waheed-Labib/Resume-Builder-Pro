import { useState } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { useResumeStore } from '@/stores/resumeStore';
import { AuthPage } from '@/components/auth/AuthPage';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { DashboardPage } from '@/components/dashboard/DashboardPage';
import { TemplateGallery } from '@/components/templates/TemplateGallery';
import { ResumeEditor } from '@/components/editor/ResumeEditor';
import { SettingsPage } from '@/components/settings/SettingsPage';

type PageType = 'dashboard' | 'templates' | 'editor' | 'settings';

const Index = () => {
  const { isAuthenticated } = useAuthStore();
  const { currentResumeId, setCurrentResume, changeTemplate, getResume } = useResumeStore();
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');

  if (!isAuthenticated) {
    return <AuthPage />;
  }

  const handleNavigate = (page: PageType) => {
    setCurrentPage(page);
  };

  const handleEditResume = (resumeId: string) => {
    setCurrentResume(resumeId);
    setCurrentPage('editor');
  };

  const handleSelectTemplate = (templateId: string) => {
    if (currentResumeId) {
      changeTemplate(currentResumeId, templateId);
      setCurrentPage('editor');
    }
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <DashboardPage
            onNavigate={handleNavigate}
            onEditResume={handleEditResume}
          />
        );
      case 'templates': {
        const selectedResume = currentResumeId ? getResume(currentResumeId) : null;
        return (
          <TemplateGallery
            onSelectTemplate={handleSelectTemplate}
            selectedTemplateId={selectedResume?.templateId}
          />
        );
      }
      case 'editor':
        if (!currentResumeId) {
          handleNavigate('dashboard');
          return null;
        }
        return (
          <ResumeEditor
            resumeId={currentResumeId}
            onBack={() => handleNavigate('dashboard')}
          />
        );
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage onNavigate={handleNavigate} onEditResume={handleEditResume} />;
    }
  };

  // Editor has its own layout
  if (currentPage === 'editor' && currentResumeId) {
    return renderContent();
  }

  return (
    <DashboardLayout currentPage={currentPage} onNavigate={handleNavigate}>
      {renderContent()}
    </DashboardLayout>
  );
};

export default Index;
