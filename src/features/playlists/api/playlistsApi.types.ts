import type {Images, Tag, User} from "@/common/types/Types.ts";

export type PlaylistsResponse = {
    data: PlaylistsData[]
    meta: PlaylistsMeta
}

export type PlaylistsData = {
    id: string,
    type: string,
    attributes: PlaylistAttributes
}

export type PlaylistAttributes = {
    title: string,
    description: string,
    addedAt: string,
    updatedAt: string,
    order: number,
    user: User,
    images: Images,
    tags: Tag[],
    currentUserReaction: number,
    likesCount: number,
    dislikesCount: number,
}

export type PlaylistsMeta = {
    page: number,
    pageSize: number,
    pageCount: number,
    totalCount: number,
}

export type FetchPlaylistsArgs = {
    pageNumber?: number
    pageSize?: number
    search?: string
    sortBy?: 'addedAt' | 'likesCount'
    sortDirection?: 'asc' | 'desc'
    tagsIds?: string[]
    userId?: string
    trackId?: string
}

export type CreatePlaylistAttributes = {
    title: string,
    description: string,
    tagIds?: string[]
}

export type CreatePlaylistArgs = {
    data: {
        type: string;
        attributes: CreatePlaylistAttributes;
    };
};

// export type PlaylistUpdateArgs = {
//     title: string,
//     description: string,
//     tagsId: string[]
// }