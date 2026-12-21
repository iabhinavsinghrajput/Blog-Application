import { useEffect, useState } from 'react'
import { getPosts, deletePost } from './api.js'

export default function PostList() {
  const [posts, setPosts] = useState([])
  const [postId, setPostId] = useState('')
  const [error, setError] = useState('')

  const load = () => getPosts().then(setPosts).catch((e) => setError(e.message))

  useEffect(() => { load() }, [])

  function handleEdit() {
    if (!postId) return alert('Please enter a valid Post ID.')
    window.location.href = '/edit/' + postId
  }

  async function handleDelete() {
    if (!postId) return alert('Please enter a valid Post ID.')
    if (!confirm('Are you sure you want to delete post ID ' + postId + '?')) return
    try {
      await deletePost(postId)
      setPostId('')
      setError('')
      load()
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">All Blog Posts</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="d-flex justify-content-end mb-3">
        <a href="/new" className="btn btn-success">+ New Post</a>
      </div>

      <div className="card p-3 mb-4">
        <h5>Update or Delete a Post by ID</h5>
        <div className="row g-2">
          <div className="col-md-4">
            <input type="number" className="form-control" placeholder="Enter Post ID"
                   value={postId} onChange={(e) => setPostId(e.target.value)} />
          </div>
          <div className="col-md-2">
            <button onClick={handleEdit} className="btn btn-primary w-100">Edit Post</button>
          </div>
          <div className="col-md-2">
            <button onClick={handleDelete} className="btn btn-danger w-100">Delete Post</button>
          </div>
        </div>
      </div>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr><th>ID</th><th>Title</th><th>Author</th><th>Content</th></tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td>{post.title}</td>
              <td>{post.author}</td>
              <td>{post.content}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
