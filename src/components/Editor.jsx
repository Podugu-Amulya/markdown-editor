import { useState, useEffect, useRef } from 'react';
import { useStore } from '../store';

export default function Editor({ file }) {
    const [content, setContent] = useState(file.content);
    const updateFileContent = useStore((state) => state.updateFileContent);
    const debounceTimer = useRef(null);

    // Sync internal state with file changes (e.g., file switching)
    useEffect(() => {
        setContent(file.content);
    }, [file.id]);

    const handleChange = (e) => {
        const newContent = e.target.value;
        setContent(newContent);

        // Debounced Auto-Save (req-debounced-save: 300-800ms)
        if (debounceTimer.current) clearTimeout(debounceTimer.current);
        debounceTimer.current = setTimeout(() => {
            updateFileContent(file.id, newContent);
        }, 500); // 500ms is within 300-800ms
    };

    return (
        <div className="flex-1 flex flex-col h-full bg-white dark:bg-slate-900">
            <textarea
                data-testid="markdown-editor"
                value={content}
                onChange={handleChange}
                className="flex-1 w-full p-8 font-mono text-sm resize-none focus:outline-none bg-transparent text-slate-700 dark:text-slate-300 placeholder-slate-400"
                placeholder="Type your markdown here..."
                spellCheck="false"
            />
        </div>
    );
}
