import { Link, useParams } from 'react-router-dom';
import { Plus, FileText, ChevronRight } from 'lucide-react';
import { useStore } from '../store';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export default function Sidebar() {
    const { fileId: activeFileId } = useParams();
    const { files, createFile } = useStore();

    return (
        <aside
            data-testid="file-browser"
            className="w-72 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 flex flex-col transition-all duration-300"
        >
            <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                    <Link to="/" className="flex items-center gap-2 font-bold text-xl text-indigo-600 dark:text-indigo-400">
                        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                            <span className="text-white text-xs">G</span>
                        </div>
                        GPP
                    </Link>
                    <button
                        onClick={() => createFile('untitled.md')}
                        data-testid="create-file-button"
                        className="p-1.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors"
                        title="Create New File"
                    >
                        <Plus className="w-4 h-4" />
                    </button>
                </div>

                <div className="space-y-1">
                    <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Files</p>
                    {Object.values(files).map((file) => (
                        <Link
                            key={file.id}
                            to={`/editor/${file.id}`}
                            data-testid={`file-item-${file.id}`}
                            className={cn(
                                "group flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200",
                                activeFileId === file.id
                                    ? "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 shadow-sm"
                                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900"
                            )}
                        >
                            <FileText className={cn(
                                "w-4 h-4",
                                activeFileId === file.id ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400"
                            )} />
                            <span className="flex-1 truncate text-sm font-medium">{file.name}</span>
                            {activeFileId === file.id && <ChevronRight className="w-4 h-4 opacity-50" />}
                        </Link>
                    ))}
                </div>
            </div>

            <div className="mt-auto p-6 border-t border-slate-100 dark:border-slate-800/50">
                <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-4">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Local Storage</p>
                    <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500 w-1/3 rounded-full"></div>
                    </div>
                </div>
            </div>
        </aside>
    );
}
