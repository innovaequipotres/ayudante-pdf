"use client";

import { create } from "zustand";
import {
  mockDiagnostic,
  mockDocuments,
  mockFolders,
  mockUser,
} from "@/mocks/mockData";
import { DEMO_MOCKS } from "@/lib/demoMocks";
import {
  clearDocumentFolderPreference,
  hideFolders,
  readDocumentOrganization,
  removeDocumentOrganization,
  saveDocumentFolder,
  saveFolderColor,
  saveFolderName,
  saveFolderParent,
} from "@/lib/documentOrganization";
import {
  USE_MOCKS,
  mapDiagnosisToResult,
  mapDocumentResponseToDocument,
  mapSessionToDocument,
} from "@/services";
import type { Barrier, DiagnosticResult, Folder, LumiDocument } from "@/types";
import type {
  ExportEdit,
  Adaptation,
  AdaptationRequest,
  ApiError,
} from "@/services";

interface LumiStore {
  user: typeof mockUser;
  documents: LumiDocument[];
  folders: Folder[];
  diagnostics: DiagnosticResult[];
  pendingUpload: File | null;
  activeFileUrl: string | null;
  activeDocument: LumiDocument | null;
  activeDiagnostic: DiagnosticResult | null;
  isLoading: boolean;
  isDocumentsLoading: boolean;
  documentsError: string | null;
  error: string | null;
  currentSessionId: string | null;

  setPendingUpload: (file: File | null) => void;
  setDemoDocument: (fileName: string, fileUrl: string) => void;
  setActiveDocument: (id: string) => void;
  updateBarrierStatus: (
    barrierId: string,
    status: "Pendiente" | "Aplicada" | "Ignorada",
  ) => void;
  updateDocumentStatus: (id: string, newStatus: LumiDocument["status"]) => void;
  createFolder: (input: {
    name: string;
    color?: string;
    parentId?: string | null;
    file?: { name: string; size: number } | null;
  }) => Folder | null;
  createFolderOnServer: (input: {
    name: string;
    color: string;
    parentId: string | null;
  }) => Promise<Folder>;
  renameFolderOnServer: (id: string, name: string) => Promise<void>;
  setFolderColor: (id: string, color: string) => void;
  moveFolderToParent: (id: string, parentId: string | null) => Promise<void>;
  moveDocumentToFolder: (id: string, folderId: string | null) => Promise<void>;
  deleteDocumentFromLibrary: (id: string) => Promise<void>;
  deleteFolderTree: (id: string) => Promise<void>;
  saveDocumentToFolder: (
    id: string,
    name: string,
    folderId: string | null,
  ) => void;
  renameDocument: (id: string, name: string) => void;
  renameDocumentOnServer: (id: string, name: string) => Promise<void>;
  loadDocuments: () => Promise<void>;
  removeDocument: (id: string) => void;
  saveDocumentEdits: (
    id: string,
    modifiedContent: string,
    barriers: Barrier[],
  ) => void;

  uploadAndAnalyze: (file: File) => Promise<void>;
  pollAnalysis: (
    sessionId: string,
    onProgress?: (update: AnalysisProgressUpdate) => void,
  ) => Promise<void>;
  fetchDiagnosis: (sessionId: string) => Promise<void>;
  exportDocument: (sessionId: string, edits: ExportEdit[]) => Promise<Blob>;
  adaptBarrier: (request: AdaptationRequest) => Promise<Adaptation>;
  clearError: () => void;
  resetAnalysisState: () => void;
}

interface AnalysisProgressUpdate {
  percent: number;
  completedSteps: number[];
  activeSteps: number[];
}

const FOLDER_COLORS = ["#8B5CF6", "#3B82F6", "#22C55E", "#F97316", "#EC4899"];

function formatStoreDate(): string {
  return new Intl.DateTimeFormat("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
}

function isUuid(value: string): boolean {
  return /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(value);
}

function normalizeFolderName(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es");
}

const initialActiveDocument =
  mockDocuments.find((document) => document.id === mockDiagnostic.documentId) ??
  null;

export const useLumiStore = create<LumiStore>((set, get) => ({
  user: mockUser,
  documents: USE_MOCKS ? mockDocuments : [],
  folders: USE_MOCKS ? mockFolders : [],
  diagnostics: USE_MOCKS ? [mockDiagnostic] : [],
  pendingUpload: null,
  activeFileUrl: null,
  activeDocument: initialActiveDocument,
  activeDiagnostic: initialActiveDocument ? mockDiagnostic : null,
  isLoading: false,
  isDocumentsLoading: false,
  documentsError: null,
  error: null,
  currentSessionId: null,

  setPendingUpload: (file) => set({ pendingUpload: file }),

  setDemoDocument: (fileName, fileUrl) => {
    const demo = DEMO_MOCKS[fileName];

    if (!demo) {
      return;
    }

    const previousFileUrl = get().activeFileUrl;
    if (previousFileUrl && previousFileUrl !== fileUrl) {
      URL.revokeObjectURL(previousFileUrl);
    }

    set((state) => {
      const document: LumiDocument = {
        id: demo.id,
        name: demo.name,
        subject: fileName.includes("Biologia")
          ? "Biología"
          : fileName.includes("Geografia")
            ? "Geografía"
            : "Literatura",
        size: demo.size,
        date: "3 de noviembre de 2026",
        status: "Analizado",
        folderId: null,
        originalContent: demo.originalContent,
        modifiedContent: demo.modifiedContent,
      };
      const barriers: Barrier[] = demo.barriers.map(
        (barrier: {
          id: string;
          severity: Barrier["severity"];
          category: string;
          original: string;
          suggestion: string;
        }) => ({
          id: barrier.id,
          type: barrier.category,
          severity: barrier.severity,
          detectedFragment: barrier.original,
          suggestion: barrier.suggestion,
          status: "Pendiente",
        }),
      );
      const diagnostic: DiagnosticResult = {
        documentId: document.id,
        globalScore: 82,
        readabilityPercentage: 80,
        barriers,
      };
      const documents = state.documents.some((item) => item.id === document.id)
        ? state.documents.map((item) =>
            item.id === document.id ? document : item,
          )
        : [document, ...state.documents];
      const diagnostics = state.diagnostics.some(
        (item) => item.documentId === document.id,
      )
        ? state.diagnostics.map((item) =>
            item.documentId === document.id ? diagnostic : item,
          )
        : [...state.diagnostics, diagnostic];

      return {
        documents,
        diagnostics,
        activeFileUrl: fileUrl,
        activeDocument: document,
        activeDiagnostic: diagnostic,
      };
    });
  },

  setActiveDocument: (id) =>
    set((state) => {
      const activeDocument = state.documents.find(
        (document) => document.id === id,
      );

      if (!activeDocument) {
        return state;
      }

      return {
        activeDocument,
        activeDiagnostic:
          state.diagnostics.find(
            (diagnostic) => diagnostic.documentId === activeDocument.id,
          ) ?? null,
      };
    }),

  updateBarrierStatus: (barrierId, status) =>
    set((state) => {
      const diagnostics = state.diagnostics.map((diagnostic) => ({
        ...diagnostic,
        barriers: diagnostic.barriers.map((barrier) =>
          barrier.id === barrierId ? { ...barrier, status } : barrier,
        ),
      }));

      return {
        diagnostics,
        activeDiagnostic: state.activeDiagnostic
          ? (diagnostics.find(
              (diagnostic) =>
                diagnostic.documentId === state.activeDiagnostic?.documentId,
            ) ?? null)
          : null,
      };
    }),

  updateDocumentStatus: (id, newStatus) =>
    set((state) => {
      const documentExists = state.documents.some(
        (document) => document.id === id,
      );

      if (!documentExists) {
        return state;
      }

      const documents = state.documents.map((document) =>
        document.id === id ? { ...document, status: newStatus } : document,
      );

      return {
        documents,
        activeDocument:
          state.activeDocument?.id === id
            ? (documents.find((document) => document.id === id) ?? null)
            : state.activeDocument,
      };
    }),

  createFolder: ({ name, color, parentId = null, file }) => {
    const cleanName = name.trim();

    if (
      !cleanName ||
      get().folders.some(
        (folder) =>
          folder.parentId === parentId &&
          normalizeFolderName(folder.name) === normalizeFolderName(cleanName),
      )
    ) {
      return null;
    }

    const folder: Folder = {
      id: `carpeta-${crypto.randomUUID()}`,
      name: cleanName,
      color:
        color ?? FOLDER_COLORS[get().folders.length % FOLDER_COLORS.length],
      parentId,
      createdAt: new Date().toISOString(),
    };
    const fileDocument: LumiDocument | null = file
      ? {
          id: `documento-${crypto.randomUUID()}`,
          name: file.name,
          subject: cleanName,
          size: `${(file.size / (1024 * 1024)).toFixed(1).replace(".", ",")} MB`,
          date: formatStoreDate(),
          status: "Analizado",
          folderId: folder.id,
          originalContent: "",
          modifiedContent: "",
        }
      : null;

    set((state) => ({
      folders: [...state.folders, folder],
      documents: fileDocument
        ? [fileDocument, ...state.documents]
        : state.documents,
    }));

    return folder;
  },

  createFolderOnServer: async ({ name, color, parentId }) => {
    const displayName = name.trim();
    if (
      !displayName ||
      get().folders.some(
        (folder) =>
          folder.parentId === parentId &&
          normalizeFolderName(folder.name) === normalizeFolderName(displayName),
      )
    ) {
      throw new Error("Ya existe una carpeta con ese nombre en este nivel.");
    }

    if (USE_MOCKS) {
      const folder = get().createFolder({ name: displayName, color, parentId });
      if (!folder) throw new Error("Ya existe una carpeta con ese nombre.");
      return folder;
    }

    const { api } = await import("@/services");
    const remoteFolder = await api.createFolder({
      name: `org-${crypto.randomUUID()}`,
      parent_id: null,
    });
    saveFolderColor(remoteFolder.id, color);
    saveFolderName(remoteFolder.id, displayName);
    if (parentId) saveFolderParent(remoteFolder.id, parentId);
    const folder: Folder = {
      id: remoteFolder.id,
      name: displayName,
      color,
      parentId,
      createdAt: remoteFolder.created_at,
    };
    set((state) => ({ folders: [...state.folders, folder] }));
    return folder;
  },

  renameFolderOnServer: async (id, name) => {
    const cleanName = name.trim();
    if (!cleanName) return;
    const folder = get().folders.find((item) => item.id === id);
    if (!folder) throw new Error("No se encontró la carpeta.");
    if (
      get().folders.some(
        (item) =>
          item.id !== id &&
          item.parentId === folder.parentId &&
          normalizeFolderName(item.name) === normalizeFolderName(cleanName),
      )
    ) {
      throw new Error("Ya existe una carpeta con ese nombre en este nivel.");
    }

    if (!USE_MOCKS && isUuid(id)) saveFolderName(id, cleanName);
    set((state) => ({
      folders: state.folders.map((folder) =>
        folder.id === id ? { ...folder, name: cleanName } : folder,
      ),
    }));
  },

  setFolderColor: (id, color) => {
    saveFolderColor(id, color);
    set((state) => ({
      folders: state.folders.map((folder) =>
        folder.id === id ? { ...folder, color } : folder,
      ),
    }));
  },

  moveFolderToParent: async (id, parentId) => {
    const folders = get().folders;
    const folder = folders.find((item) => item.id === id);
    if (!folder) throw new Error("No se encontró la carpeta.");

    const descendantIds = new Set<string>([id]);
    let parents = [id];
    while (parents.length > 0) {
      parents = folders
        .filter((item) => item.parentId && parents.includes(item.parentId))
        .map((item) => item.id);
      parents.forEach((descendantId) => descendantIds.add(descendantId));
    }
    if (parentId && descendantIds.has(parentId)) {
      throw new Error("No podés mover una carpeta dentro de sí misma.");
    }
    if (parentId && !folders.some((item) => item.id === parentId)) {
      throw new Error("No se encontró la carpeta de destino.");
    }
    if (
      folders.some(
        (item) =>
          item.id !== id &&
          item.parentId === parentId &&
          normalizeFolderName(item.name) === normalizeFolderName(folder.name),
      )
    ) {
      throw new Error("Ya existe una carpeta con ese nombre en el destino.");
    }

    if (!USE_MOCKS && isUuid(id)) saveFolderParent(id, parentId);

    set((state) => ({
      folders: state.folders.map((item) =>
        item.id === id ? { ...item, parentId } : item,
      ),
    }));
  },

  moveDocumentToFolder: async (id, folderId) => {
    if (folderId && !get().folders.some((folder) => folder.id === folderId)) {
      throw new Error("No se encontró la carpeta de destino.");
    }

    if (!USE_MOCKS && isUuid(id) && folderId) {
      const { api } = await import("@/services");
      const updated = await api.updateDocument(id, { folder_id: folderId });
      folderId = updated.folder_id;
      clearDocumentFolderPreference(id);
    } else if (!USE_MOCKS && isUuid(id)) {
      saveDocumentFolder(id, null);
    }

    set((state) => ({
      documents: state.documents.map((document) =>
        document.id === id ? { ...document, folderId } : document,
      ),
    }));
  },

  deleteDocumentFromLibrary: async (id) => {
    if (!USE_MOCKS && isUuid(id)) {
      const { api } = await import("@/services");
      await api.deleteDocument(id);
    }
    removeDocumentOrganization([], [id]);
    get().removeDocument(id);
  },

  deleteFolderTree: async (id) => {
    const folders = get().folders;
    const folderIds = new Set<string>([id]);
    let parents = [id];
    while (parents.length > 0) {
      parents = folders
        .filter(
          (folder) => folder.parentId && parents.includes(folder.parentId),
        )
        .map((folder) => folder.id);
      parents.forEach((folderId) => folderIds.add(folderId));
    }
    const documentIds = new Set(
      get()
        .documents.filter(
          (document) => document.folderId && folderIds.has(document.folderId),
        )
        .map((document) => document.id),
    );

    try {
      if (!USE_MOCKS) {
        const { api } = await import("@/services");
        const remoteDocuments = await api.listDocuments();
        const organization = readDocumentOrganization();
        const remoteDocumentIds = remoteDocuments
          .filter((document) => {
            const folderId = Object.prototype.hasOwnProperty.call(
              organization.documentFolders,
              document.id,
            )
              ? organization.documentFolders[document.id]
              : document.folder_id;
            return folderId !== null && folderIds.has(folderId);
          })
          .map((document) => document.id);
        remoteDocumentIds.forEach((documentId) => documentIds.add(documentId));
        await Promise.all(
          remoteDocumentIds.map((documentId) => api.deleteDocument(documentId)),
        );

        const depthOf = (folderId: string) => {
          let depth = 0;
          let current = folders.find((folder) => folder.id === folderId);
          while (current?.parentId) {
            depth += 1;
            current = folders.find((folder) => folder.id === current?.parentId);
          }
          return depth;
        };
        const deepestFirst = [...folderIds].sort(
          (left, right) => depthOf(right) - depthOf(left),
        );
        const hiddenFolderIds: string[] = [];
        for (const folderId of deepestFirst.filter(isUuid)) {
          try {
            await api.deleteFolder(folderId);
          } catch (error) {
            const apiError = error as { code?: string; status?: number };
            if (
              apiError.status === 409 &&
              apiError.code === "folder_has_documents"
            ) {
              hiddenFolderIds.push(folderId);
              continue;
            }
            throw error;
          }
        }
        hideFolders(hiddenFolderIds);
      }
    } catch (error) {
      await get().loadDocuments();
      throw error;
    }

    const deletedDocumentIds = [...documentIds];
    removeDocumentOrganization([...folderIds], deletedDocumentIds);
    set((state) => ({
      folders: state.folders.filter((folder) => !folderIds.has(folder.id)),
      documents: state.documents.filter(
        (document) => !documentIds.has(document.id),
      ),
      diagnostics: state.diagnostics.filter(
        (diagnostic) => !documentIds.has(diagnostic.documentId),
      ),
      activeDocument:
        state.activeDocument && documentIds.has(state.activeDocument.id)
          ? null
          : state.activeDocument,
      activeDiagnostic:
        state.activeDiagnostic &&
        documentIds.has(state.activeDiagnostic.documentId)
          ? null
          : state.activeDiagnostic,
    }));
  },

  saveDocumentToFolder: (id, name, folderId) => {
    saveDocumentFolder(id, folderId);
    set((state) => {
      const cleanName = name.trim();
      const documentExists = state.documents.some(
        (document) => document.id === id,
      );

      if (!cleanName || !documentExists) {
        return state;
      }

      const documents = state.documents.map((document) =>
        document.id === id
          ? {
              ...document,
              name: cleanName,
              folderId,
              status: "Guardado" as const,
              date: formatStoreDate(),
            }
          : document,
      );

      return {
        documents,
        activeDocument:
          state.activeDocument?.id === id
            ? (documents.find((document) => document.id === id) ?? null)
            : state.activeDocument,
      };
    });
  },

  renameDocument: (id, name) =>
    set((state) => {
      const documentExists = state.documents.some(
        (document) => document.id === id,
      );

      if (!documentExists) {
        return state;
      }

      const documents = state.documents.map((document) =>
        document.id === id ? { ...document, name } : document,
      );

      return {
        documents,
        activeDocument:
          state.activeDocument?.id === id
            ? (documents.find((document) => document.id === id) ?? null)
            : state.activeDocument,
      };
    }),

  renameDocumentOnServer: async (id, name) => {
    const cleanName = name.trim();
    if (!cleanName) return;

    if (USE_MOCKS || !/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(id)) {
      get().renameDocument(id, cleanName);
      return;
    }

    const { api } = await import("@/services");
    const updated = await api.updateDocument(id, { filename: cleanName });
    set((state) => {
      const documents = state.documents.map((document) =>
        document.id === id
          ? { ...document, name: updated.filename ?? cleanName }
          : document,
      );

      return {
        documents,
        activeDocument:
          state.activeDocument?.id === id
            ? (documents.find((document) => document.id === id) ?? null)
            : state.activeDocument,
      };
    });
  },

  loadDocuments: async () => {
    if (USE_MOCKS) return;

    set({ isDocumentsLoading: true, documentsError: null });

    try {
      const { api } = await import("@/services");
      const [remoteDocuments, remoteFolders] = await Promise.all([
        api.listDocuments(),
        api.listFolders(),
      ]);
      const mappedDocuments = remoteDocuments.map((document) =>
        mapDocumentResponseToDocument(document),
      );
      const recentDetails = await Promise.all(
        remoteDocuments.slice(0, 4).map(async (remoteDocument) => {
          const [content, diagnosis, edits] = await Promise.all([
            api.getContent(remoteDocument.id).catch(() => null),
            api.getDiagnosis(remoteDocument.id).catch(() => null),
            api.getDocumentEdits(remoteDocument.id).catch(() => null),
          ]);
          const hasAppliedEdits = Boolean(
            edits?.edits.length ||
            edits?.observation_states.some((item) => item.state === "applied"),
          );
          const document = mapDocumentResponseToDocument(
            remoteDocument,
            content ?? undefined,
            hasAppliedEdits,
          );
          const diagnostic =
            content && diagnosis
              ? mapDiagnosisToResult(diagnosis, content)
              : null;

          if (diagnostic && edits) {
            const states = new Map(
              edits.observation_states.map((item) => [
                item.observation_id,
                item.state,
              ]),
            );
            diagnostic.barriers = diagnostic.barriers.map((barrier) => {
              const state = states.get(barrier.id);
              const savedText = edits.edits.find(
                (item) => item.block_id === barrier.blockId,
              )?.text;
              return state
                ? {
                    ...barrier,
                    suggestion: savedText ?? barrier.suggestion,
                    status:
                      state === "applied"
                        ? "Aplicada"
                        : state === "ignored"
                          ? "Ignorada"
                          : "Pendiente",
                  }
                : savedText
                  ? { ...barrier, suggestion: savedText, status: "Aplicada" }
                  : barrier;
            });
          }

          return { document, diagnostic };
        }),
      );
      const organization = readDocumentOrganization();
      const hiddenFolderIds = new Set(organization.hiddenFolders);
      const folderColors = [
        "#8B5CF6",
        "#3B82F6",
        "#22C55E",
        "#F97316",
        "#EC4899",
      ];
      const documentDetails = new Map(
        recentDetails.map((item) => [item.document.id, item]),
      );

      set({
        documents: mappedDocuments.map((document) => {
          const details = documentDetails.get(document.id);
          const mapped = details
            ? { ...document, ...details.document }
            : document;
          return Object.prototype.hasOwnProperty.call(
            organization.documentFolders,
            mapped.id,
          )
            ? { ...mapped, folderId: organization.documentFolders[mapped.id] }
            : mapped;
        }),
        diagnostics: recentDetails.flatMap((item) =>
          item.diagnostic ? [item.diagnostic] : [],
        ),
        folders: [
          ...remoteFolders
            .filter((folder) => !hiddenFolderIds.has(folder.id))
            .map((folder, index) => ({
              id: folder.id,
              name: organization.folderNames[folder.id] ?? folder.name,
              color:
                organization.folderColors[folder.id] ??
                folderColors[index % folderColors.length],
              parentId: Object.prototype.hasOwnProperty.call(
                organization.folderParents,
                folder.id,
              )
                ? organization.folderParents[folder.id]
                : folder.parent_id,
              createdAt: folder.created_at,
            })),
          ...get().folders.filter((folder) => !isUuid(folder.id)),
        ],
        isDocumentsLoading: false,
      });
    } catch (error) {
      set({
        isDocumentsLoading: false,
        documentsError:
          error instanceof Error
            ? error.message
            : "No se pudieron cargar tus documentos.",
      });
    }
  },

  removeDocument: (id) =>
    set((state) => ({
      documents: state.documents.filter((document) => document.id !== id),
      diagnostics: state.diagnostics.filter(
        (diagnostic) => diagnostic.documentId !== id,
      ),
      activeDocument:
        state.activeDocument?.id === id ? null : state.activeDocument,
      activeDiagnostic:
        state.activeDiagnostic?.documentId === id
          ? null
          : state.activeDiagnostic,
    })),

  saveDocumentEdits: (id, modifiedContent, barriers) =>
    set((state) => {
      const documentExists = state.documents.some(
        (document) => document.id === id,
      );

      if (!documentExists) {
        return state;
      }

      const documents = state.documents.map((document) =>
        document.id === id
          ? { ...document, modifiedContent, status: "En edición" as const }
          : document,
      );
      const diagnostics = state.diagnostics.map((diagnostic) =>
        diagnostic.documentId === id ? { ...diagnostic, barriers } : diagnostic,
      );

      return {
        documents,
        diagnostics,
        activeDocument:
          state.activeDocument?.id === id
            ? (documents.find((document) => document.id === id) ?? null)
            : state.activeDocument,
        activeDiagnostic:
          state.activeDiagnostic?.documentId === id
            ? (diagnostics.find((diagnostic) => diagnostic.documentId === id) ??
              null)
            : state.activeDiagnostic,
      };
    }),

  clearError: () => set({ error: null }),

  resetAnalysisState: () =>
    set({
      isLoading: false,
      error: null,
      currentSessionId: null,
      pendingUpload: null,
    }),

  uploadAndAnalyze: async (file: File) => {
    if (USE_MOCKS) {
      const fileUrl = URL.createObjectURL(file);
      get().setPendingUpload(file);
      get().setDemoDocument(file.name, fileUrl);
      return;
    }

    const fileUrl = URL.createObjectURL(file);
    const previousFileUrl = get().activeFileUrl;
    if (previousFileUrl && previousFileUrl !== fileUrl) {
      URL.revokeObjectURL(previousFileUrl);
    }

    set({
      isLoading: true,
      error: null,
      currentSessionId: null,
      pendingUpload: file,
      activeFileUrl: fileUrl,
    });

    try {
      const { api } = await import("@/services");
      const session = await api.createSessionFromFile(file);
      const document = mapSessionToDocument({
        ...session,
        filename: session.filename ?? file.name,
      });

      set((state) => {
        const documents = state.documents.some(
          (item) => item.id === document.id,
        )
          ? state.documents.map((item) =>
              item.id === document.id ? document : item,
            )
          : [document, ...state.documents];

        return {
          documents,
          activeDocument: document,
          currentSessionId: session.session_id,
          isLoading: false,
          pendingUpload: file,
          activeFileUrl: fileUrl,
        };
      });
    } catch (err) {
      if (get().activeFileUrl === fileUrl) {
        URL.revokeObjectURL(fileUrl);
      }
      const apiError = err as ApiError;
      set({
        isLoading: false,
        error: apiError.message ?? "Error al subir el archivo",
        currentSessionId: null,
        activeFileUrl: null,
      });
      throw err;
    }
  },

  pollAnalysis: async (sessionId: string, onProgress) => {
    if (USE_MOCKS) {
      return;
    }

    set({ isLoading: true, error: null });

    try {
      const { api } = await import("@/services");

      onProgress?.({ percent: 5, completedSteps: [], activeSteps: [0] });
      await api.extractContent(sessionId);
      onProgress?.({ percent: 28, completedSteps: [0], activeSteps: [1] });
      onProgress?.({ percent: 42, completedSteps: [0], activeSteps: [1, 2] });
      const diagnosis = await api.analyzeSession(sessionId, true);
      onProgress?.({
        percent: 76,
        completedSteps: [0, 1, 2],
        activeSteps: [3],
      });
      const extracted = await api.getContent(sessionId);

      const document = mapSessionToDocument(
        {
          session_id: sessionId,
          source_type: "pdf",
          filename: get().pendingUpload?.name ?? null,
          size_bytes: get().pendingUpload?.size ?? null,
          status: "analyzed",
          created_at: new Date().toISOString(),
        },
        extracted,
      );
      const diagnostic = mapDiagnosisToResult(diagnosis, extracted);

      const fileUrl = get().activeFileUrl;

      set((state) => {
        const documents = state.documents.some(
          (item) => item.id === document.id,
        )
          ? state.documents.map((item) =>
              item.id === document.id ? document : item,
            )
          : [document, ...state.documents];
        const diagnostics = state.diagnostics.some(
          (item) => item.documentId === document.id,
        )
          ? state.diagnostics.map((item) =>
              item.documentId === document.id ? diagnostic : item,
            )
          : [...state.diagnostics, diagnostic];

        return {
          documents,
          diagnostics,
          activeDocument: document,
          activeDiagnostic: diagnostic,
          activeFileUrl: fileUrl,
          isLoading: false,
          currentSessionId: sessionId,
        };
      });
      onProgress?.({
        percent: 100,
        completedSteps: [0, 1, 2, 3],
        activeSteps: [],
      });
    } catch (err) {
      const apiError = err as ApiError;
      set({
        isLoading: false,
        error: apiError.message ?? "Error al analizar el documento",
      });
      throw err;
    }
  },

  fetchDiagnosis: async (sessionId: string) => {
    if (USE_MOCKS) {
      return;
    }

    set({ isLoading: true, error: null });

    try {
      const { api } = await import("@/services");

      const session = await api.getSession(sessionId);
      const extracted = await api.getContent(sessionId);
      const diagnosis = await api.getDiagnosis(sessionId);

      const document = mapSessionToDocument(
        {
          ...session,
          filename: session.filename ?? get().pendingUpload?.name ?? null,
        },
        extracted,
      );
      const diagnostic = mapDiagnosisToResult(diagnosis, extracted);

      const fileUrl = get().activeFileUrl;

      set((state) => {
        const documents = state.documents.some(
          (item) => item.id === document.id,
        )
          ? state.documents.map((item) =>
              item.id === document.id ? document : item,
            )
          : [document, ...state.documents];
        const diagnostics = state.diagnostics.some(
          (item) => item.documentId === document.id,
        )
          ? state.diagnostics.map((item) =>
              item.documentId === document.id ? diagnostic : item,
            )
          : [...state.diagnostics, diagnostic];

        return {
          documents,
          diagnostics,
          activeDocument: document,
          activeDiagnostic: diagnostic,
          activeFileUrl: fileUrl,
          isLoading: false,
          currentSessionId: sessionId,
        };
      });
    } catch (err) {
      const apiError = err as ApiError;
      set({
        isLoading: false,
        error: apiError.message ?? "Error al obtener el diagnóstico",
      });
      throw err;
    }
  },

  exportDocument: async (sessionId: string, edits: ExportEdit[]) => {
    if (USE_MOCKS) {
      throw new Error("Export not available in mock mode");
    }

    const { api } = await import("@/services");
    return api.exportPdf(sessionId, edits);
  },

  adaptBarrier: async (request: AdaptationRequest) => {
    if (USE_MOCKS) {
      throw new Error("Adaptation not available in mock mode");
    }

    const { api } = await import("@/services");
    return api.adaptBarrier(request);
  },
}));
