import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CreativeFile {
  url: string;
  name: string;
  size: number;
  duration: number;
  resolution: string;
  hasAudio: boolean;
}

interface CreativeVersion {
  version: number;
  file: CreativeFile;
  status: 'pending' | 'changes_requested' | 'approved';
  reviewComments?: string;
  uploadedAt: string;
}

interface CreativeState {
  currentCreative: CreativeFile | null;
  currentVersion: number;
  status: 'pending' | 'changes_requested' | 'approved';
  reviewComments?: string;
  history: CreativeVersion[];
  notes: string;
  
  // Acciones
  uploadCreative: (file: CreativeFile) => void;
  setStatus: (status: 'pending' | 'changes_requested' | 'approved', comments?: string) => void;
  uploadNewVersion: (file: CreativeFile) => void;
  setNotes: (notes: string) => void;
  reset: () => void;
}

export const useCreativeStore = create<CreativeState>()(
  persist(
    (set, get) => ({
      currentCreative: null,
      currentVersion: 0,
      status: 'pending',
      reviewComments: undefined,
      history: [],
      notes: '',

      uploadCreative: (file) => {
        const newVersion: CreativeVersion = {
          version: 1,
          file,
          status: 'pending',
          uploadedAt: new Date().toISOString(),
        };
        
        set({
          currentCreative: file,
          currentVersion: 1,
          status: 'pending',
          reviewComments: undefined,
          history: [newVersion],
        });
      },

      setStatus: (status, comments) => {
        const { history, currentVersion } = get();
        
        const updatedHistory = history.map((v) =>
          v.version === currentVersion
            ? { ...v, status, reviewComments: comments }
            : v
        );
        
        set({
          status,
          reviewComments: comments,
          history: updatedHistory,
        });
      },

      uploadNewVersion: (file) => {
        const { history, currentVersion } = get();
        
        const newVersion: CreativeVersion = {
          version: currentVersion + 1,
          file,
          status: 'pending',
          uploadedAt: new Date().toISOString(),
        };
        
        set({
          currentCreative: file,
          currentVersion: currentVersion + 1,
          status: 'pending',
          reviewComments: undefined,
          history: [...history, newVersion],
        });
      },

      setNotes: (notes) => set({ notes }),

      reset: () =>
        set({
          currentCreative: null,
          currentVersion: 0,
          status: 'pending',
          reviewComments: undefined,
          history: [],
          notes: '',
        }),
    }),
    {
      name: 'dooh-creative',
    }
  )
);

