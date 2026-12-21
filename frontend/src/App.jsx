import PostList from './PostList.jsx'
import PostForm from './PostForm.jsx'

export default function App() {
  const path = window.location.pathname
  const edit = path.match(/^\/edit\/(\d+)$/)

  if (path === '/new') return <PostForm />
  if (edit) return <PostForm id={edit[1]} />
  return <PostList />
}
