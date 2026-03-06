import type {
    PlaylistsData
} from "@/features/playlists/api/playlistsApi.types.ts";
import defaultCover from '@/assets/images/default-playlist-cover.png'
import s from './Playlist.module.css'
import {
    useUploadPlayListCoverMutation
} from "@/features/playlists/api/playlistsApi.ts";
import type {ChangeEvent} from "react";

type Props = {
    playlist: PlaylistsData,
    handleDeletePlaylist: (playlistId: string) => void,
    handleUpdatePlaylist: (playlist: PlaylistsData) => void,
}

export const PlaylistItem = ({
                                 playlist,
                                 handleDeletePlaylist,
                                 handleUpdatePlaylist
                             }: Props) => {

    const originalCover = playlist.attributes.images.main?.find(img => img.type === 'original')
    const src = originalCover ? originalCover.url : defaultCover

    const [uploadCover] = useUploadPlayListCoverMutation()



    const uploadCoverHandler = (e: ChangeEvent<HTMLInputElement>) => {
        const maxSize = 1024 * 1024
        const allowedTypes = ['image/png', 'image/jpeg', 'image/gif']

        const file = e.target.files?.length && e.target.files[0]

        if (!file) return

        if (!allowedTypes.includes(file.type)){
            alert('Only JPEG, PNG or GIF images are allowed')
            return
        }

        if (file.size> maxSize) {
            alert(`The file is too large. Max size is ${Math.round(maxSize / 1024)} KB`)
            return
        }
    uploadCover({playlistId: playlist.id, file})
    }

    return (
        <div>
            <img src={src} alt={'cover'} width={'100px'} className={s.cover}/>
            <input type={"file"} accept={'image/jpeg, image/png, image/gif'}
                   onChange={uploadCoverHandler}/>
            <div>title: {playlist.attributes.title} </div>
            <div>description: {playlist.attributes.description} </div>
            <div>userName: {playlist.attributes.user.name} </div>
            <div>addedAt: {playlist.attributes.addedAt} </div>
            <button
                onClick={() => handleDeletePlaylist(playlist.id)}>delete
            </button>
            <button
                onClick={() => handleUpdatePlaylist(playlist)}>update
            </button>
        </div>
    )
}