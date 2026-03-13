import { Link } from 'react-router-dom';
import { FileEdit, Plus, Sparkles } from 'lucide-react';
import { useStore } from '../store';

export default function Home() {
    const createFile = useStore((state) => state.createFile);
    const activeFileId = useStore((state) => state.activeFileId);

    return (
        <div
            data-testid="home-page"
            className="flex flex-col items-center justify-center min-h-screen p-6 text-center"
        >
            <div className="max-w-2xl w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="flex justify-center">
                    <div className="p-4 bg-indigo-600 rounded-2xl shadow-xl shadow-indigo-500/20">
                        <FileEdit className="w-12 h-12 text-white" />
                    </div>
                </div>

                <div className="space-y-2">
                    <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl">
                        Modern <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">Markdown</span> Editor
                    </h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400">
                        A powerful, multi-page editor with real-time preview and client-side persistence.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link
                        to={`/editor/${activeFileId}`}
                        className="flex items-center gap-2 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl hover:scale-105 transition-transform shadow-lg"
                    >
                        <Sparkles className="w-5 h-5" />
                        Open Last File
                    </Link>
                    <button
                        onClick={() => {
                            createFile('untitled.md');
                        }}
                        data-testid="create-file-button"
                        className="flex items-center gap-2 px-8 py-4 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                    >
                        <Plus className="w-5 h-5" />
                        Create New File
                    </button>
                </div>
            </div>
        </div>
    );
}
