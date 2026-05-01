import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getApiErrorMessage } from '@/api/axios'
import Loader from '@/components/Loader'
import PageShell from '@/components/PageShell'
import PostCard from '@/components/PostCard'
import { useAuth } from '@/context/AuthContext'
import { usePosts } from '@/context/PostContext'
import {
  getAuthorName,
  getPostContent,
  getPostDate,
  getPostId,
  getPostReadTime,
  isPostOwner,
} from '@/utils/post'

function SinglePost() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { posts, fetchPosts, fetchPostById, deletePost } = usePosts()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [pageError, setPageError] = useState('')

  useEffect(() => {
    let isActive = true

    fetchPostById(id)
      .then((fetchedPost) => {
        if (isActive) {
          if (!fetchedPost) {
            setPageError('This post could not be found.')
            return
          }

          setPost(fetchedPost)
        }
      })
      .catch((error) => {
        if (isActive) {
          setPageError(getApiErrorMessage(error, 'Unable to load this story.'))
        }
      })
      .finally(() => {
        if (isActive) {
          setLoading(false)
        }
      })

    return () => {
      isActive = false
    }
  }, [fetchPostById, id])

  useEffect(() => {
    if (posts.length < 3) {
      fetchPosts().catch(() => {})
    }
  }, [fetchPosts, posts.length])

  const canManage = post ? isPostOwner(post, user) : false

  const relatedPosts = useMemo(
    () => posts.filter((item) => getPostId(item) !== String(id)).slice(0, 2),
    [id, posts],
  )

  const handleDelete = async () => {
    const postId = getPostId(post)

    if (!postId) {
      return
    }

    if (!window.confirm('Delete this post permanently?')) {
      return
    }

    try {
      await deletePost(postId)
      toast.success('Post deleted.')
      navigate('/dashboard', { replace: true })
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Unable to delete this post.'))
    }
  }

  if (loading) {
    return <Loader label="Opening story..." fullScreen />
  }

  if (pageError || !post) {
    return (
      <PageShell>
        <div className="rounded-[28px] border border-[#8f3d28]/20 bg-[#8f3d28]/8 px-5 py-4 text-sm text-[#8f3d28]">
          {pageError || 'Unable to display this post.'}
        </div>
      </PageShell>
    )
  }

  return (
    <PageShell className="space-y-8">
      <section className="paper-panel overflow-hidden p-8 sm:p-10 lg:p-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="badge-chip">{getPostReadTime(post)}</span>
              <span className="text-sm text-[#6b6058]">{getPostDate(post)}</span>
              <span className="text-sm text-[#6b6058]">By {getAuthorName(post)}</span>
            </div>
            <h1 className="mt-6 font-editorial text-[clamp(3.2rem,7vw,6.4rem)] leading-[0.92] text-[#17120e] text-balance">
              {post?.title || 'Untitled story'}
            </h1>
          </div>

          {canManage ? (
            <div className="flex flex-wrap gap-3">
              <Link to={`/edit/${getPostId(post)}`} className="btn-secondary">
                Edit post
              </Link>
              <button
                type="button"
                onClick={handleDelete}
                className="rounded-full border border-[#8f3d28]/20 bg-[#8f3d28]/8 px-5 py-3 font-semibold text-[#8f3d28] transition hover:bg-[#8f3d28]/12"
              >
                Delete post
              </button>
            </div>
          ) : null}
        </div>

        <article className="mt-10 whitespace-pre-line text-[1.02rem] leading-9 text-[#433a34]">
          {getPostContent(post)}
        </article>
      </section>

      <section className="glass-panel p-6 sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#867870]">
              Continue reading
            </p>
            <h2 className="mt-3 font-editorial text-5xl leading-none text-[#17120e]">
              More from the blog.
            </h2>
          </div>
          <Link to="/" className="btn-secondary">
            Back to home
          </Link>
        </div>

        {relatedPosts.length > 0 ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {relatedPosts.map((relatedPost, index) => (
              <PostCard
                key={getPostId(relatedPost)}
                post={relatedPost}
                index={index}
              />
            ))}
          </div>
        ) : (
          <p className="mt-8 text-sm leading-7 text-[#5d534c]">
            More stories will appear here as the feed grows.
          </p>
        )}
      </section>
    </PageShell>
  )
}

export default SinglePost
