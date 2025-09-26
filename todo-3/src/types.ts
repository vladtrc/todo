export type Id = string;
export type DateTime = string; // ISO 8601 datetime string

export interface Todo {
    id: Id;
    title: string;
    due?: DateTime;
    project?: string;
    comments?: number;
    attachments?: number;
    completed: boolean;
}
