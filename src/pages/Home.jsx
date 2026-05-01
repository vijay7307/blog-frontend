import { useDeferredValue, useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { getApiErrorMessage } from '@/api/axios'
import Loader from '@/components/Loader'
import PageShell from '@/components/PageShell'
import PostCard from '@/components/PostCard'
import { useAuth } from '@/context/AuthContext'
import { usePosts } from '@/context/PostContext'
import {
  getAuthorName,
  getPostContent,
  getPostExcerpt,
  getPostId,
  getPostReadTime,
} from '@/utils/post'

const statCards = (postCount, authorCount) => [
  { label: 'Published stories', value: `${postCount}` },
  { label: 'Writers in motion', value: `${authorCount}` },
  { label: 'Reading tempo', value: 'Curated daily' },
]

function Home() {
  const MotionDiv = motion.div
  const { isAuthenticated } = useAuth()
  const { posts, loadingPosts, fetchPosts } = usePosts()
  const [search, setSearch] = useState('')
  const [pageError, setPageError] = useState('')
  const deferredSearch = useDeferredValue(search)

  useEffect(() => {
    let isActive = true

    fetchPosts().catch((error) => {
      if (isActive) {
        setPageError(getApiErrorMessage(error, 'Unable to load posts right now.'))
      }
    })

    return () => {
      isActive = false
    }
  }, [fetchPosts])

  const filteredPosts = useMemo(() => {
    const query = deferredSearch.trim().toLowerCase()

    if (!query) {
      return posts
    }

    return posts.filter((post) => {
      const haystack = `${post?.title || ''} ${getPostContent(post)}`.toLowerCase()
      return haystack.includes(query)
    })
  }, [deferredSearch, posts])

  const showcasePosts = useMemo(
    () => (filteredPosts.length ? filteredPosts : posts).slice(0, 3),
    [filteredPosts, posts],
  )

  const uniqueAuthors = useMemo(
    () => new Set(posts.map((post) => getAuthorName(post)).filter(Boolean)).size,
    [posts],
  )

  if (loadingPosts && posts.length === 0) {
    return <Loader label="Loading the latest stories..." fullScreen />
  }

  return (
    <PageShell className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="glass-panel p-8 sm:p-10">
          <span className="badge-chip">Modern blog experience</span>
          <h1 className="mt-6 font-editorial text-[clamp(3.4rem,8vw,6.8rem)] leading-[0.92] text-[#17120e] text-balance">
            Stories with elegance, motion, and a real editorial pulse.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[#5d534c]">
            Explore a polished publishing frontend built for authentication, author
            workflows, and immersive reading. Every screen is responsive, animated,
            and designed to feel deliberate.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#story-grid" className="btn-primary">
              Browse stories
            </a>
            <Link
              to={isAuthenticated ? '/create' : '/register'}
              className="btn-secondary"
            >
              {isAuthenticated ? 'Write a new post' : 'Create an account'}
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {statCards(posts.length, uniqueAuthors).map((item, index) => (
              <MotionDiv
                key={item.label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.12 + index * 0.08 }}
                className="rounded-[28px] border border-black/10 bg-white/70 p-4"
              >
                <p className="text-xs uppercase tracking-[0.24em] text-[#867870]">
                  {item.label}
                </p>
                <p className="mt-4 text-2xl font-semibold text-[#17120e]">
                  {item.value}
                </p>
              </MotionDiv>
            ))}
          </div>
        </div>

        <div className="relative min-h-[420px] overflow-hidden rounded-[36px] border border-black/10 bg-[#17120e] p-6 text-white shadow-[0_32px_80px_rgba(23,18,14,0.18)] sm:p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(215,163,72,0.24),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(194,90,60,0.22),transparent_36%)]" />
          <div className="relative z-10">
            <p className="text-xs uppercase tracking-[0.32em] text-white/60">
              Featured composition
            </p>
            <div className="mt-8 space-y-4">
              {showcasePosts.length > 0 ? (
                showcasePosts.map((post, index) => (
                  <MotionDiv
                    key={getPostId(post)}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, delay: 0.16 + index * 0.08 }}
                    className={`rounded-[28px] border border-white/10 bg-white/10 p-5 backdrop-blur-sm ${
                      index === 1 ? 'ml-6' : index === 2 ? 'ml-10' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs uppercase tracking-[0.24em] text-white/50">
                        {getPostReadTime(post)}
                      </span>
                      <span className="text-xs text-white/50">
                        {getAuthorName(post)}
                      </span>
                    </div>
                    <h2 className="mt-4 font-editorial text-4xl leading-none text-white">
                      {post?.title || 'Untitled story'}
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-white/70">
                      {getPostExcerpt(post, 120)}
                    </p>
                  </MotionDiv>
                ))
              ) : (
                <div className="rounded-[28px] border border-white/10 bg-white/10 p-8">
                  <p className="text-sm uppercase tracking-[0.24em] text-white/50">
                    Waiting for the first story
                  </p>
                  <h2 className="mt-4 font-editorial text-4xl leading-none text-white">
                    Once posts arrive, this space becomes your live showcase.
                  </h2>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="glass-panel flex flex-col gap-5 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[#867870]">
            Discover
          </p>
          <h2 className="mt-3 font-editorial text-5xl leading-none text-[#17120e]">
            Find the next story worth reading.
          </h2>
        </div>

        <div className="w-full max-w-xl">
          <label htmlFor="search-posts" className="sr-only">
            Search posts
          </label>
          <input
            id="search-posts"
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by title or phrase"
            className="input-field"
          />
          <p className="mt-3 text-sm text-[#6a5f57]">
            Showing {filteredPosts.length} of {posts.length} stories
          </p>
        </div>
      </section>

      {pageError ? (
        <div className="rounded-[28px] border border-[#8f3d28]/20 bg-[#8f3d28]/8 px-5 py-4 text-sm text-[#8f3d28]">
          {pageError}
        </div>
      ) : null}

      <section id="story-grid" className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#867870]">
              Story grid
            </p>
            <h2 className="mt-3 font-editorial text-5xl leading-none text-[#17120e]">
              Read what is publishing now.
            </h2>
          </div>

          {loadingPosts ? (
            <div className="rounded-full border border-black/10 bg-white/65 px-4 py-2 text-sm text-[#5d534c]">
              Refreshing feed...
            </div>
          ) : null}
        </div>

        {filteredPosts.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredPosts.map((post, index) => (
              <PostCard key={getPostId(post)} post={post} index={index} />
            ))}
          </div>
        ) : (
          <div className="paper-panel p-8 text-center">
            <p className="text-xs uppercase tracking-[0.24em] text-[#867870]">
              No matches
            </p>
            <h3 className="mt-4 font-editorial text-4xl leading-none text-[#17120e]">
              Nothing matched that search yet.
            </h3>
            <p className="mt-4 text-sm leading-7 text-[#5d534c]">
              Try a different phrase or clear the search field to reveal all stories.
            </p>
          </div>
        )}
      </section>
    </PageShell>
  )
}

export default Home
