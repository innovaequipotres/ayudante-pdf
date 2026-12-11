export interface DocumentOrganization {
  folderColors: Record<string, string>;
  folderNames: Record<string, string>;
  folderParents: Record<string, string | null>;
  documentFolders: Record<string, string | null>;
  hiddenFolders: string[];
}

const STORAGE_KEY = "ayudante-pdf:document-organization:v1";

function emptyOrganization(): DocumentOrganization {
  return {
    folderColors: {},
    folderNames: {},
    folderParents: {},
    documentFolders: {},
    hiddenFolders: [],
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readStringMap(value: unknown): Record<string, string> {
  if (!isRecord(value)) return {};
  return Object.fromEntries(
    Object.entries(value).filter(
      (entry): entry is [string, string] => typeof entry[1] === "string",
    ),
  );
}

function readNullableStringMap(value: unknown): Record<string, string | null> {
  if (!isRecord(value)) return {};
  return Object.fromEntries(
    Object.entries(value).filter(
      (entry): entry is [string, string | null] =>
        typeof entry[1] === "string" || entry[1] === null,
    ),
  );
}

function readStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

export function readDocumentOrganization(): DocumentOrganization {
  if (typeof window === "undefined") return emptyOrganization();

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return emptyOrganization();
    const parsed: unknown = JSON.parse(stored);
    if (!isRecord(parsed)) return emptyOrganization();

    return {
      folderColors: readStringMap(parsed.folderColors),
      folderNames: readStringMap(parsed.folderNames),
      folderParents: readNullableStringMap(parsed.folderParents),
      documentFolders: readNullableStringMap(parsed.documentFolders),
      hiddenFolders: readStringArray(parsed.hiddenFolders),
    };
  } catch {
    return emptyOrganization();
  }
}

function writeDocumentOrganization(organization: DocumentOrganization): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(organization));
  } catch {
    // Keep the current view usable when browser storage is unavailable.
  }
}

export function saveFolderColor(folderId: string, color: string): void {
  const organization = readDocumentOrganization();
  organization.folderColors[folderId] = color;
  writeDocumentOrganization(organization);
}

export function saveFolderName(folderId: string, name: string): void {
  const organization = readDocumentOrganization();
  organization.folderNames[folderId] = name;
  writeDocumentOrganization(organization);
}

export function hideFolders(folderIds: string[]): void {
  const organization = readDocumentOrganization();
  organization.hiddenFolders = [
    ...new Set([...organization.hiddenFolders, ...folderIds]),
  ];
  writeDocumentOrganization(organization);
}

export function saveFolderParent(
  folderId: string,
  parentId: string | null,
): void {
  const organization = readDocumentOrganization();
  organization.folderParents[folderId] = parentId;
  writeDocumentOrganization(organization);
}

export function saveDocumentFolder(
  documentId: string,
  folderId: string | null,
): void {
  const organization = readDocumentOrganization();
  organization.documentFolders[documentId] = folderId;
  writeDocumentOrganization(organization);
}

export function clearDocumentFolderPreference(documentId: string): void {
  const organization = readDocumentOrganization();
  delete organization.documentFolders[documentId];
  writeDocumentOrganization(organization);
}

export function removeDocumentOrganization(
  folderIds: string[],
  documentIds: string[],
): void {
  const organization = readDocumentOrganization();
  folderIds.forEach((folderId) => {
    delete organization.folderColors[folderId];
    delete organization.folderNames[folderId];
    delete organization.folderParents[folderId];
  });
  documentIds.forEach((documentId) => {
    delete organization.documentFolders[documentId];
  });
  writeDocumentOrganization(organization);
}
