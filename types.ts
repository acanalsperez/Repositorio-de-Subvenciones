export interface Subvention {
  id: string;
  concepto: string;
  explicacion: string;
  requisitos: string[];
  plazos: string;
}

export interface Comment {
  id: string;
  text: string;
  date: string;
}

export interface AttachedFile {
  name: string;
  size: number;
  type: string;
}

export interface SavedProject extends Subvention {
  color: string;
  comments: Comment[];
  files: AttachedFile[];
}
