export interface Users {
    id: number,
    name: string,
    username: string,
    email: string,
    website: string
}

export interface Posts {
    userId: number,
    id: number,
    title: string,
    body: string,
}

export interface Comments {
    postId: number,
    id: number,
    name: string,
    email: string,
    body: string,
}

export interface Albums {
    userId: number,
    id: number,
    title: string
}

export interface Photos {
    albumId: number,
    id: number,
    title: string,
    url: string,
}

export interface Todos {
    userId: number,
    id: number,
    title: string,
    completed: boolean
}