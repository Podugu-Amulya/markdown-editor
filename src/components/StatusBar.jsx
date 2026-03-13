import { FileCode, Activity } from 'lucide-react';

export default function StatusBar({ content }) {
    const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
    const charCount = content.length;

    return (
        <footer className="h-8 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-6 flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                    <Activity className="w-3 h-3 text-emerald-500" />
                    <span>UTF-8</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <FileCode className="w-3 h-3 text-indigo-500" />
                    <span>Markdown</span>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div data-testid="word-count-display">
                    Words: <span className="text-slate-900 dark:text-slate-200">{wordCount}</span>
                </div>
                <div>
                    Characters: <span className="text-slate-900 dark:text-slate-200">{charCount}</span>
                </div>
                <div className="flex items-center gap-1.5 pl-4 border-l border-slate-200 dark:border-slate-800">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Syncing enabled</span>
                </div>
            </div>
        </footer>
    );
}
