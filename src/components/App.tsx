import { Box, Button, Modal, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from 'react-toastify';
import { client } from "../apiclient/apiClient";
import Modal2 from 'react-bootstrap/Modal';
import InfiniteScroll from 'react-infinite-scroll-component';

interface Post {
    userId: number,
    id: number,
    title: string,
    body: string
}

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
};



function App() {

    const [posts, setPosts] = useState<Post[]>([])
    const [isOpen, setOpen] = useState(false)
    const [delId, setDelId] = useState<number | null>(null)
    const [selectedPost, setSelectedPost] = useState<Post | null>(null)
    const { handleSubmit, reset, register } = useForm()

    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);

    const handleClose2 = () => setDelId(null)
    const handleShow = (id: number) => setDelId(id);

    useEffect(() => {
        getPosts(page)
    }, [page])

    useEffect(() => {
        if (selectedPost) {
            reset({
                title: selectedPost.title,
                body: selectedPost.body
            })
        } else {
            reset({ title: "", body: "" })
        }
    }, [selectedPost, reset])

    const getPosts = async (page: number) => {
        const limit = 10;
        const res = await client.get(`/posts?_page=${page}&_limit=${limit}`);
        const newPosts: Post[] = res.data;

        setPosts((prev) => [...prev, ...newPosts]);

        if (newPosts.length < limit) setHasMore(false);
    }

    const createPost = (data: any) => {
        if (selectedPost) {
            const updated = { ...selectedPost, ...data }
            updatePost(updated)
        } else {
            client({
                url: `/posts`,
                method: "POST",
                data: { ...data, userId: 16565656 }
            }).then(() => {
                toast.success('Post created successfully')
                setOpen(false)
                reset()

                setPosts([])
                setPage(1)
                setHasMore(true)
            })
        }
        reset({ title: "", body: "" })
    }

    const delPost = (id: number) => {
        client.delete(`/posts/${id}`).then(() => {
            setPosts(posts.filter(p => p.id !== id))
        })
    }

    const editPost = (id: number) => {
        const post = posts.find(p => p.id == id)
        if (post) {
            setSelectedPost(post)
            setOpen(true)
        }
    }

    const updatePost = (updated: Post) => {
        client.patch(`/posts/${updated.id}`, updated).then(() => {
            setPosts(posts.map(p => p.id === updated.id ? updated : p))
            toast.success('post updated successfully')
            setOpen(false)
        }).catch(() => toast.error("post updating error"))
    }

    return (
        <div className="container">
            <InfiniteScroll
                dataLength={posts.length}
                next={() => setPage(prev => prev + 1)}
                hasMore={hasMore}
                loader={<h4>Loading...</h4>}
                endMessage={<p>No more posts 🚀</p>}
            >

                <Button variant="contained" onClick={() => setOpen(true)}>Open modal</Button>
                <div className="row" >
                    {posts.map(post => {
                        return (
                            <div key={post.id} className="col-md-3 my-2" >
                                <div className="card" >
                                    <div className="card-header"><strong>{post.id} {post.title}</strong></div>
                                    <div className="card-body">
                                        <p>{post.body}</p>
                                        <button onClick={() => handleShow(post.id)} title="Delete" className="btn btn-danger">del</button>
                                        <button onClick={() => editPost(post.id)} className="btn btn-warning mx-3">edit</button>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>

                <Modal
                    open={isOpen}
                    onClose={() => setOpen(false)}
                    aria-labelledby="modal-modal-title"
                    aria-describedby="modal-modal-description"
                >
                    <Box sx={style} >
                        <Typography id="modal-modal-title" variant="h6" component="h2">
                            Create Post
                        </Typography>
                        <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                            <form onSubmit={handleSubmit(createPost)} >
                                <div className="mb-3">
                                    <label htmlFor="title" className="form-label">Title</label>
                                    <input {...register("title")} type="text" className="form-control" id="title" />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="body" className="form-label">Body</label>
                                    <textarea {...register("body")} name="body" className="form-control" ></textarea>
                                </div>
                                <button type="submit" className="btn btn-primary">Submit</button>
                            </form>
                        </Typography>
                    </Box>
                </Modal>

                <Modal2 show={delId !== null} onHide={handleClose2}>
                    <Modal2.Header closeButton>
                        <h2>Deleting Post</h2>
                    </Modal2.Header>
                    <Modal2.Body>are you sure to delete this post</Modal2.Body>
                    <Modal2.Footer>
                        <button onClick={() => handleClose2()} className="btn btn-outline-success">cancel</button>
                        <button onClick={() => {
                            if (delId !== null) delPost(delId)
                            handleClose2()
                        }} className="btn btn-outline-danger">yes</button>
                    </Modal2.Footer>
                </Modal2>
            </InfiniteScroll>
        </div>
    )
}

export default App