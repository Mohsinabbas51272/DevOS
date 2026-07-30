import React from 'react';
import { DevOSProvider, useDevOS } from './context/DevOSContext';
import { Sidebar } from './components/layout/Sidebar';
import { Topbar } from './components/layout/Topbar';
import { CommandPalette } from './components/layout/CommandPalette';
import { HomeDashboard } from './components/dashboard/HomeDashboard';
import { TasksView } from './components/tasks/TasksView';
import { NotesView } from './components/notes/NotesView';
import { SnippetsView } from './components/snippets/SnippetsView';
import { SqlWorkbench } from './components/sql/SqlWorkbench';
import { ErDiagramVisualizer } from './components/sql/ErDiagramVisualizer';
import { ApiManager } from './components/api/ApiManager';
import { CredentialsVault } from './components/vault/CredentialsVault';
import { DeploymentManager } from './components/deployments/DeploymentManager';
import { FileManager } from './components/files/FileManager';
import { BookmarkManager } from './components/bookmarks/BookmarkManager';
import { MeetingNotesView } from './components/meetings/MeetingNotesView';
import { TimeTrackerView } from './components/time/TimeTrackerView';
import { ChangelogView } from './components/changelog/ChangelogView';
import { AiAssistantDrawer } from './components/ai/AiAssistantDrawer';
import { SettingsView } from './components/settings/SettingsView';

const MainContent: React.FC = () => {
  const { activeTab } = useDevOS();

  const renderTab = () => {
    switch (activeTab) {
      case 'dashboard':
      case 'overview':
        return <HomeDashboard />;
      case 'tasks':
        return <TasksView />;
      case 'notes':
        return <NotesView />;
      case 'snippets':
        return <SnippetsView />;
      case 'sql':
        return <SqlWorkbench />;
      case 'er_diagram':
        return <ErDiagramVisualizer />;
      case 'api':
        return <ApiManager />;
      case 'vault':
        return <CredentialsVault />;
      case 'deployments':
        return <DeploymentManager />;
      case 'files':
        return <FileManager />;
      case 'bookmarks':
        return <BookmarkManager />;
      case 'meetings':
        return <MeetingNotesView />;
      case 'time':
        return <TimeTrackerView />;
      case 'changelog':
        return <ChangelogView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <HomeDashboard />;
    }
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 h-screen bg-devos-bg overflow-hidden">
      <Topbar />
      <main className="flex-1 overflow-hidden">{renderTab()}</main>
      <CommandPalette />
      <AiAssistantDrawer />
    </div>
  );
};

export function App() {
  return (
    <DevOSProvider>
      <div className="flex h-screen w-screen overflow-hidden bg-devos-bg text-devos-text">
        <Sidebar />
        <MainContent />
      </div>
    </DevOSProvider>
  );
}

export default App;
