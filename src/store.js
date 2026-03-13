import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const LOCAL_STORAGE_KEY = 'markdown-editor-storage';

export const useStore = create(
    persist(
        (set, get) => ({
            files: {
                'welcome.md': {
                    id: 'welcome.md',
                    name: 'welcome.md',
                    content: '# Welcome!\n\nThis is your first markdown file. Start editing in the pane on the left!'
                },
            },
            activeFileId: 'welcome.md',
            theme: 'light',

            createFile: (name = 'untitled.md') => {
                const id = name === 'untitled.md' ? `untitled-${Date.now()}.md` : name;
                set((state) => ({
                    files: {
                        ...state.files,
                        [id]: { id, name, content: '' },
                    },
                    activeFileId: id,
                }));
            },

            updateFileContent: (fileId, newContent) => {
                set((state) => ({
                    files: {
                        ...state.files,
                        [fileId]: { ...state.files[fileId], content: newContent },
                    },
                }));
            },

            setActiveFileId: (fileId) => {
                set({ activeFileId: fileId });
            },

            toggleTheme: () => {
                set((state) => {
                    const newTheme = state.theme === 'light' ? 'dark' : 'light';
                    if (newTheme === 'dark') {
                        document.documentElement.classList.add('dark');
                    } else {
                        document.documentElement.classList.remove('dark');
                    }
                    return { theme: newTheme };
                });
            },
        }),
        {
            name: LOCAL_STORAGE_KEY,
        }
    )
);

// Expose store for verification (req-zustand-store)
if (typeof window !== 'undefined') {
    window.zustandStore = {
        getState: () => useStore.getState(),
    };

    window.getLocalStorageState = () => {
        const data = localStorage.getItem(LOCAL_STORAGE_KEY);
        return data ? JSON.parse(data).state : null;
    };
}
