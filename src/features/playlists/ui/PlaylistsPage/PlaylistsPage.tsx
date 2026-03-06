import {
    useDeletePlaylistMutation,
    useFetchPlaylistsQuery,
} from "@/features/playlists/api/playlistsApi.ts";
import s from './PlaylistsPage.module.css'
import {
    CreatePlaylistForm
} from "@/features/playlists/ui/PlaylistsPage/CreatePlaylistForm/CreatePlaylistForm.tsx";
import {useState} from "react";
import type {
    CreatePlaylistAttributes,
    PlaylistsData
} from "@/features/playlists/api/playlistsApi.types.ts";
import {useForm} from "react-hook-form";
import {
    PlaylistItem
} from "@/features/playlists/ui/PlaylistsPage/PlaylistItem/PlaylistItem.tsx";
import {
    EditedPlaylistItem
} from "@/features/playlists/ui/PlaylistsPage/EditPlaylistForm/EditPlaylistForm.tsx";

export const PlaylistsPage = () => {
    const [playlistId, setPlaylistId] = useState<string | null>(null)
    const {register, handleSubmit, reset} = useForm<CreatePlaylistAttributes>()

    const { data } = useFetchPlaylistsQuery()

    const [deletePlaylist] = useDeletePlaylistMutation()

    const handleDeletePlaylist = (playlistId: string) => {
        if (confirm('Are you sure you want to delete the playlist?')) {
            deletePlaylist(playlistId)
        }
    }

    const handleUpdatePlaylist = (playlistAll: PlaylistsData | null) => {
        if (playlistAll) {
            setPlaylistId(playlistAll.id)
            reset({
                    title: playlistAll.attributes.title,
                    description: playlistAll.attributes.description,
                    tagIds: playlistAll.attributes.tags.map((tag) => tag.id)
                }
            )
        } else {
            setPlaylistId(null)
        }
    }

    return (
        <div className={s.container}>
            <h1>Playlists Page</h1>
            <CreatePlaylistForm/>
            <div className={s.items}>
                {data?.data.map((playlist) => {

                        const isEditing = playlistId === playlist.id

                        return (
                            <div className={s.item} key={playlist.id}>
                                {isEditing ? (
                                    <EditedPlaylistItem playlistId={playlist.id}
                                                        register={register}
                                                        handleSubmit={handleSubmit}
                                                        handleUpdatePlaylist={handleUpdatePlaylist}
                                                        setPlaylistId={setPlaylistId}
                                    />
                                ) : (
                                    <PlaylistItem playlist={playlist}
                                                  handleDeletePlaylist={handleDeletePlaylist}
                                                  handleUpdatePlaylist={handleUpdatePlaylist}/>
                                )}
                            </div>)
                    }
                )}
            </div>
        </div>
    );
};