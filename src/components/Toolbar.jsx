import { Bold, Italic } from 'lucide-react';

export default function Toolbar() {
    const insertFormatting = (syntax, placeholder) => {
        const textarea = document.querySelector('[data-testid="markdown-editor"]');
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const text = textarea.value;
        const selectedText = text.substring(start, end);

        let replacement;
        if (selectedText) {
            // Wrap selected text
            replacement = `${syntax}${selectedText}${syntax}`;
        } else {
            // Insert placeholder
            replacement = `${syntax}${placeholder}${syntax}`;
        }

        const newText = text.substring(0, start) + replacement + text.substring(end);

        // Programmatically update the value and trigger React's onChange
        const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value").set;
        nativeInputValueSetter.call(textarea, newText);

        const event = new Event('input', { bubbles: true });
        textarea.dispatchEvent(event);

        // Set selection back
        textarea.focus();
        const newCursorPos = start + syntax.length + (selectedText ? selectedText.length : placeholder.length) + syntax.length;
        textarea.setSelectionRange(newCursorPos, newCursorPos);
    };

    return (
        <div className="flex items-center gap-1">
            <button
                onClick={() => insertFormatting('**', 'bold text')}
                data-testid="toolbar-bold-button"
                className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                title="Bold (Ctrl+B)"
            >
                <Bold className="w-4 h-4" />
            </button>
            <button
                onClick={() => insertFormatting('*', 'italic text')}
                data-testid="toolbar-italic-button"
                className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                title="Italic (Ctrl+I)"
            >
                <Italic className="w-4 h-4" />
            </button>
            <div className="w-px h-4 bg-slate-200 dark:bg-slate-800 mx-2" />
        </div>
    );
}
