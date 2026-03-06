import type {
    SubmitHandler,
    UseFormHandleSubmit,
    UseFormRegister
} from "react-hook-form";
import type {
    CreatePlaylistAttributes,
    PlaylistsData
} from "@/features/playlists/api/playlistsApi.types.ts";
import {
    useUpdatePlaylistMutation
} from "@/features/playlists/api/playlistsApi.ts";

type Props = {
    playlistId: string,
    register: UseFormRegister<CreatePlaylistAttributes>
    handleSubmit: UseFormHandleSubmit<CreatePlaylistAttributes>
    handleUpdatePlaylist: (playlist: PlaylistsData | null) => void,
    setPlaylistId: (playlistId: null) => void,
}

export const EditedPlaylistItem = ({
                                       playlistId,
                                       register,
                                       handleSubmit,
                                       handleUpdatePlaylist,
                                       setPlaylistId,
                                   }: Props) => {

    const [updatePlaylist] = useUpdatePlaylistMutation()

    const onSubmit: SubmitHandler<CreatePlaylistAttributes> = (data) => {

        const arg = {
            data: {
                type: "playlists",
                attributes: data
            }
        }

        if (!playlistId) return
        updatePlaylist({playlistId, data: arg}).unwrap().then(() => {
            setPlaylistId(null)
        }).catch((err) => {
            console.log('Error - ', err)
        })
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <h2>Edit Playlist</h2>
            <div>
                <input {...register('title')}
                       placeholder={'title'}/>
            </div>
            <div>
                <input {...register('description')}
                       placeholder={'description'}/>
            </div>
            <button type={'submit'}>save</button>
            <button type={'button'}
                    onClick={() => handleUpdatePlaylist(null)}>cancel
            </button>
        </form>
    )
}