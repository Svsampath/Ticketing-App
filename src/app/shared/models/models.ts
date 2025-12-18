export type UserRole = 'ENDUSER' | 'SUPPUSER';

export interface User {
    id: number;
    username: string;
    role: UserRole;
    fullName: string;
    avatar?: string;
}

export type TicketPriority = 'Low' | 'Medium' | 'High';
export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
export type TicketCategory = 'Bug' | 'Error' | 'Request';

export interface Comment {
    id: number;
    authorId: number;
    authorName: string;
    content: string;
    createdAt: Date;
    isInternal: boolean; // For filtering internal comments
}

export interface Ticket {
    id: number;
    title: string;
    description: string;
    category: TicketCategory;
    priority: TicketPriority;
    status: TicketStatus;

    creatorId: number;
    creatorName: string;

    assignedToId?: number; // Support user ID
    assignedToName?: string;

    createdAt: Date;
    updatedAt: Date;

    comments: Comment[];
}
