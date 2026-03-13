import { useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Editor from '../components/Editor';
import Preview from '../components/Preview';
import Toolbar from '../components/Toolbar';
import StatusBar from '../components/StatusBar';
import { useStore } from '../store';
import { useEffect } from 'react';

export default function EditorPage() {
    const { fileId } = useParams();
    const { files, setActiveFileId, theme, toggleTheme } = useStore();
    const file = files[fileId];

    useEffect(() => {
        if (fileId && files[fileId]) {
            setActiveFileId(fileId);
        }
    }, [fileId, files, setActiveFileId]);

    if (!file) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <p className="text-xl font-medium">File not found.</p>
            </div>
        );
    }

    return (
        <div
            data-testid="editor-layout"
            className="flex h-screen overflow-hidden"
        >
            <Sidebar />

            <main className="flex-1 flex flex-col min-w-0">
                <header className="h-16 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm z-10">
                    <div className="flex items-center gap-3">
                        <span className="font-semibold text-slate-700 dark:text-slate-300">File:</span>
                        <span className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-lg text-sm font-mono border border-slate-200 dark:border-slate-700">
                            {file.name}
                        </span>
                    </div>

                    <div className="flex items-center gap-4">
                        <Toolbar />
                        <button
                            onClick={toggleTheme}
                            data-testid="theme-toggle-button"
                            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            title="Toggle Theme"
                        >
                            {theme === 'light' ? '🌙' : '☀️'}
                        </button>
                    </div>
                </header>

                <div className="flex-1 flex min-h-0">
                    <div className="flex-1 border-r border-slate-200 dark:border-slate-800 flex flex-col">
                        <Editor file={file} />
                    </div>
                    <div className="flex-1 bg-slate-50 dark:bg-slate-900 overflow-auto">
                        <Preview content={file.content} />
                    </div>
                </div>

                <StatusBar content={file.content} />
            </main>
        </div>
    );
}
