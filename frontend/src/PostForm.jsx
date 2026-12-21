import { useEffect, useState } from 'react'
import { getPost, createPost, updatePost } from './api.js'

export default function PostForm({ id }) {
  const editing = Boolean(id)
  const [post, setPost] = useState({ title: '', author: '', content: '' })
  const [error, setError] = useState('')

  useEffect(() => {
    if (editing) getPost(id).then(setPost).catch((e) => setError(e.message))
  }, [id])

  const change = (e) => setPost({ ...post, [e.target.name]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      await (editing ? updatePost(id, post) : createPost(post))
      window.location.href = '/'
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">{editing ? 'Edit Blog Post' : 'Create New Blog Post'}</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
        <div className="mb-3">
          <label className="form-label" htmlFor="title">Title</label>
          <input id="title" name="title" className="form-control" required
                 placeholder={editing ? 'Update post title' : 'Enter post title'}
                 value={post.title ?? ''} onChange={change} />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="author">Author</label>
          <input id="author" name="author" className="form-control" required
                 placeholder={editing ? 'Update author name' : 'Enter author name'}
                 value={post.author ?? ''} onChange={change} />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="content">Content</label>
          <textarea id="content" name="content" className="form-control" rows="6" required
                    placeholder={editing ? 'Update post content...' : 'Write your post content here...'}
                    value={post.content ?? ''} onChange={change} />
        </div>
        <div className="d-flex justify-content-between">
          <a href="/" className="btn btn-secondary">{editing ? 'Back' : 'Cancel'}</a>
          <button type="submit" className={'btn ' + (editing ? 'btn-primary' : 'btn-success')}>
            {editing ? 'Update Post' : 'Publish Post'}
          </button>
        </div>
      </form>
    </div>
  )
}
