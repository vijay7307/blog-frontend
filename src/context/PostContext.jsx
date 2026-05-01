import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import api from '@/api/axios'
import { extractPost, extractPosts, getPostId, isPostOwner } from '@/utils/post'

const PostContext = createContext(null)

const upsertPost = (items, incomingPost) => {
  const postId = getPostId(incomingPost)

  if (!postId) {
    return items
  }

  const exists = items.some((post) => getPostId(post) === postId)

  if (!exists) {
    return [incomingPost, ...items]
  }

  return items.map((post) =>
    getPostId(post) === postId ? { ...post, ...incomingPost } : post,
  )
}

export function PostProvider({ children }) {
  const [posts, setPosts] = useState([])
  const [loadingPosts, setLoadingPosts] = useState(false)
  const [postsError, setPostsError] = useState('')

  const fetchPosts = useCallback(async () => {
    setLoadingPosts(true)
    setPostsError('')

    try {
      const response = await api.get('/posts')
      const nextPosts = extractPosts(response.data)
      setPosts(nextPosts)
      return nextPosts
    } catch (error) {
      setPostsError(error?.message || 'Unable to fetch posts.')
      throw error
    } finally {
      setLoadingPosts(false)
    }
  }, [])

  const fetchPostById = useCallback(async (id) => {
    const response = await api.get(`/posts/${id}`)
    const post = extractPost(response.data)

    if (post) {
      setPosts((currentPosts) => upsertPost(currentPosts, post))
    }

    return post
  }, [])

  const createPost = useCallback(async (payload) => {
    const response = await api.post('/posts', payload)
    const post = extractPost(response.data)

    if (post) {
      setPosts((currentPosts) => upsertPost(currentPosts, post))
    }

    return post
  }, [])

  const updatePost = useCallback(async (id, payload) => {
    const response = await api.put(`/posts/${id}`, payload)
    const post = extractPost(response.data)

    if (post) {
      setPosts((currentPosts) => upsertPost(currentPosts, post))
    }

    return post
  }, [])

  const deletePost = useCallback(async (id) => {
    await api.delete(`/posts/${id}`)
    setPosts((currentPosts) =>
      currentPosts.filter((post) => getPostId(post) !== String(id)),
    )
  }, [])

  const getPostFromStore = useCallback(
    (id) => posts.find((post) => getPostId(post) === String(id)),
    [posts],
  )

  const getUserPosts = useCallback(
    (user) => posts.filter((post) => isPostOwner(post, user)),
    [posts],
  )

  const value = useMemo(
    () => ({
      posts,
      loadingPosts,
      postsError,
      fetchPosts,
      fetchPostById,
      createPost,
      updatePost,
      deletePost,
      getPostFromStore,
      getUserPosts,
    }),
    [
      posts,
      loadingPosts,
      postsError,
      fetchPosts,
      fetchPostById,
      createPost,
      updatePost,
      deletePost,
      getPostFromStore,
      getUserPosts,
    ],
  )

  return <PostContext.Provider value={value}>{children}</PostContext.Provider>
}

export const usePosts = () => {
  const context = useContext(PostContext)

  if (!context) {
    throw new Error('usePosts must be used inside PostProvider')
  }

  return context
}
