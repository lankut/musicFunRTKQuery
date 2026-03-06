import type {
    CreatePlaylistArgs,
    FetchPlaylistsArgs,
    PlaylistsData,
    PlaylistsResponse
} from "@/features/playlists/api/playlistsApi.types.ts";
import {baseApi} from "@/app/api/baseApi.ts";
import type { Images } from "@/common/types";

export const playlistsApi = baseApi.injectEndpoints({
        endpoints: build => ({
            fetchPlaylists: build.query<PlaylistsResponse, FetchPlaylistsArgs| void>({
                query: () => {
                    return {
                        method: 'GET',
                        url: 'playlists'
                    }
                },
                providesTags: ['playlistsApi']
            }),
            createPlaylist: build.mutation<{
                data: PlaylistsData
            }, CreatePlaylistArgs>({
                query: body => ({
                    method: 'POST',
                    url: 'playlists',
                    body
                }),
                invalidatesTags: ['playlistsApi']
            }),
            deletePlaylist: build.mutation<void, string>({
                query: (playlistId) => ({
                    method: 'DELETE',
                    url: `playlists/${playlistId}`
                }),
                invalidatesTags: ['playlistsApi']
            }),
            updatePlaylist: build.mutation<void, {
                playlistId: string,
                // data: PlaylistUpdateArgs
                data: CreatePlaylistArgs
            }>({
                query: ({playlistId, data}) => ({
                    method: 'PUT',
                    url: `playlists/${playlistId}`,
                    body: data
                }),
                 invalidatesTags: ['playlistsApi']
            }),
            uploadPlayListCover: build.mutation<Images, {playlistId: string, file: File}>( {
                query: ({playlistId, file})=>{

                    const formData = new FormData()
                    formData.append('file', file)
                    return {
                        url: `playlists/${playlistId}/images/main`,
                        method: 'post',
                        body: formData
                    }
                },
                invalidatesTags: ['Playlist']
            })
        })
    }
)

// })

export const {
    useFetchPlaylistsQuery,
    useCreatePlaylistMutation,
    useDeletePlaylistMutation,
    useUpdatePlaylistMutation,
    useUploadPlayListCoverMutation
} = playlistsApi