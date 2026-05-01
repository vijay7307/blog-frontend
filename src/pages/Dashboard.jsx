import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import { getApiErrorMessage } from '@/api/axios'
import Loader from '@/components/Loader'
import PageShell from '@/components/PageShell'
import PostCard from '@/components/PostCard'
import { useAuth } from '@/context/AuthContext'
import { usePosts } from '@/context/PostContext'
import { getPostContent, getPostDate, getPostId } from '@/utils/post'

const sortByRecent = (left, right) => {
  const leftDate = new Date(left?.updatedAt || left?.createdAt || 0).getTime()
  const rightDate = new Date(right?.updatedAt || right?.createdAt || 0).getTime()
  return rightDate - leftDate
}

function Dashboard() {
  const { user } = useAuth()
  const { posts, loadingPosts, fetchPosts, deletePost, getUserPosts } = usePosts()
  const [pageError, setPageError] = useState('')

  useEffect(() => {
    let isActive = true

    fetchPosts().catch((error) => {
      if (isActive) {
        setPageError(getApiErrorMessage(error, 'Unable to load your dashboard.'))
      }
    })

    return () => {
      isActive = false
    }
  }, [fetchPosts])

  const userPosts = useMemo(
    () => [...getUserPosts(user)].sort(sortByRecent),
    [getUserPosts, user],
  )

  const totalWords = useMemo(
    () =>
      userPosts.reduce(
        (sum, post) =>
          sum + getPostContent(post).trim().split(/\s+/).filter(Boolean).length,
        0,
      ),
    [userPosts],
  )

  const handleDelete = async (post) => {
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
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Unable to delete this post.'))
    }
  }

  if (loadingPosts && posts.length === 0) {
    return <Loader label="Preparing your dashboard..." fullScreen />
  }

  return (
    <PageShell className="space-y-8">
      <section className="glass-panel p-8 sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#867870]">
              Dashboard
            </p>
            <h1 className="mt-4 font-editorial text-[clamp(3rem,6vw,5.4rem)] leading-[0.92] text-[#17120e]">
              Your writing cockpit, {user?.name || 'Writer'}.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#5d534c]">
              Manage your published work, review output at a glance, and launch the
              next post from a focused author workspace.
            </p>
          </div>

          <Link to="/create" className="btn-primary">
            Create new post
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-[28px] border border-black/10 bg-white/70 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-[#867870]">
              Total posts
            </p>
            <p className="mt-4 text-3xl font-semibold text-[#17120e]">
              {userPosts.length}
            </p>
          </div>
          <div className="rounded-[28px] border border-black/10 bg-white/70 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-[#867870]">
              Words written
            </p>
            <p className="mt-4 text-3xl font-semibold text-[#17120e]">{totalWords}</p>
          </div>
          <div className="rounded-[28px] border border-black/10 bg-white/70 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-[#867870]">
              Latest update
            </p>
            <p className="mt-4 text-3xl font-semibold text-[#17120e]">
              {userPosts[0] ? getPostDate(userPosts[0]) : 'No posts yet'}
            </p>
          </div>
        </div>
      </section>

      {pageError ? (
        <div className="rounded-[28px] border border-[#8f3d28]/20 bg-[#8f3d28]/8 px-5 py-4 text-sm text-[#8f3d28]">
          {pageError}
        </div>
      ) : null}

      {userPosts.length > 0 ? (
        <section className="space-y-5">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#867870]">
              Your posts
            </p>
            <h2 className="mt-3 font-editorial text-5xl leading-none text-[#17120e]">
              Everything you have published so far.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {userPosts.map((post, index) => (
              <PostCard
                key={getPostId(post)}
                post={post}
                index={index}
                showManageActions
                onDelete={handleDelete}
              />
            ))}
          </div>
        </section>
      ) : (
        <section className="paper-panel p-8 text-center sm:p-10">
          <p className="text-xs uppercase tracking-[0.24em] text-[#867870]">
            Empty workspace
          </p>
          <h2 className="mt-4 font-editorial text-5xl leading-none text-[#17120e]">
            Your first story has not been published yet.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#5d534c]">
            Create a new post and it will appear here with edit and delete controls
            available only to you.
          </p>
          <div className="mt-8">
            <Link to="/create" className="btn-primary">
              Start writing
            </Link>
          </div>
        </section>
      )}
    </PageShell>
  )
}

export default Dashboard
