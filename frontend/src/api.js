async function request(path = '', options) {
  const res = await fetch('/api/posts' + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (res.status === 404) throw new Error('Post not found.')
  if (!res.ok) throw new Error('Something went wrong (error ' + res.status + ').')
  return res.status === 204 ? null : res.json()
}

export const getPosts = () => request()
export const getPost = (id) => request('/' + id)
export const createPost = (post) => request('', { method: 'POST', body: JSON.stringify(post) })
export const updatePost = (id, post) => request('/' + id, { method: 'PUT', body: JSON.stringify(post) })
export const deletePost = (id) => request('/' + id, { method: 'DELETE' })
