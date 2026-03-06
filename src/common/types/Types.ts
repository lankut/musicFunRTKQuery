export type User = {
    id: string,
    name: string,
}
export type Images = {
    main: Cover[]
}

export type Cover = {
    url: string,
    width: number,
    height: number,
    fileSize: number,
    type: 'original' | 'medium' | 'thumbnail',
}

export type Tag = {
    id: string,
    name: string,
}