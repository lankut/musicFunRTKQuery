import {type SubmitHandler, useForm} from "react-hook-form";
import type {
    CreatePlaylistAttributes
} from "@/features/playlists/api/playlistsApi.types.ts";
import {
    useCreatePlaylistMutation
} from "@/features/playlists/api/playlistsApi.ts";

export const CreatePlaylistForm = () => {
    const {register, handleSubmit, reset} = useForm<CreatePlaylistAttributes>()

    const [createPlaylist] = useCreatePlaylistMutation()

    const onSubmit: SubmitHandler<CreatePlaylistAttributes> = (data) => {
        console.log(data)
        const atr = {
            data: {
                type: "playlists",
                attributes: data
            }
        }

        createPlaylist(atr).unwrap().then(() => {
            reset()
        }).catch(error => {
            console.log(error)
        })

    }


    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <h2>Create new playlist</h2>
            <div>
                <input {...register('title')} placeholder={'title'}/>
            </div>
            <div>
                <input {...register('description')}
                       placeholder={'description'}/>
            </div>
            <button>create playlist</button>
        </form>
    )
}