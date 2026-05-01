import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  getAuthorName,
  getPostDate,
  getPostExcerpt,
  getPostId,
  getPostReadTime,
} from '@/utils/post'

function PostCard({ post, index = 0, showManageActions = false, onDelete }) {
  const MotionArticle = motion.article
  const postId = getPostId(post)

  if (!postId) {
    return null
  }

  return (
    <MotionArticle
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="glass-panel group relative flex h-full flex-col overflow-hidden p-6"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#c25a3c]/60 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

      <div className="mb-5 flex items-start justify-between gap-3">
        <span className="badge-chip">{getPostReadTime(post)}</span>
        <span className="text-xs uppercase tracking-[0.18em] text-[#7b6d63]">
          {getPostDate(post)}
        </span>
      </div>

      <h3 className="font-editorial text-[2rem] leading-none text-[#17120e]">
        {post?.title || 'Untitled story'}
      </h3>

      <p className="mt-4 flex-1 text-sm leading-7 text-[#5d534c]">
        {getPostExcerpt(post, 170)}
      </p>

      <div className="mt-6">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#8d7f75]">
          Author
        </p>
        <p className="mt-1 font-medium text-[#17120e]">{getAuthorName(post)}</p>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link to={`/post/${postId}`} className="btn-primary px-4 py-2 text-sm">
          Read More
        </Link>

        {showManageActions ? (
          <>
            <Link to={`/edit/${postId}`} className="btn-secondary px-4 py-2 text-sm">
              Edit
            </Link>
            <button
              type="button"
              onClick={() => onDelete?.(post)}
              className="rounded-full border border-[#8f3d28]/20 bg-[#8f3d28]/8 px-4 py-2 text-sm font-semibold text-[#8f3d28] transition hover:bg-[#8f3d28]/12"
            >
              Delete
            </button>
          </>
        ) : null}
      </div>
    </MotionArticle>
  )
}

export default PostCard
