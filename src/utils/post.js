export const getPostId = (post) => String(post?._id ?? post?.id ?? '')

const normalize = (value) => String(value ?? '').trim().toLowerCase()

const authorEntity = (post) =>
  post?.author || post?.user || post?.owner || post?.createdBy || null

export const getPostOwnerId = (post) => {
  const author = authorEntity(post)

  if (author && typeof author === 'object') {
    return String(author._id ?? author.id ?? author.userId ?? author.sub ?? '')
  }

  return String(post?.userId ?? post?.authorId ?? post?.ownerId ?? author ?? '')
}

export const getAuthorName = (post) => {
  const author = authorEntity(post)

  if (author && typeof author === 'object') {
    return (
      author.name ||
      author.username ||
      author.fullName ||
      (author.email ? author.email.split('@')[0] : '') ||
      'Anonymous author'
    )
  }

  return post?.authorName || post?.username || author || 'Anonymous author'
}

export const getPostContent = (post) =>
  post?.content || post?.body || post?.description || ''

export const getPostExcerpt = (post, limit = 150) => {
  const content = getPostContent(post).replace(/\s+/g, ' ').trim()

  if (!content) {
    return 'No preview available yet. Open the story to see the full piece.'
  }

  return content.length > limit
    ? `${content.slice(0, limit).trimEnd()}...`
    : content
}

export const getPostDate = (post) => {
  const value = post?.updatedAt || post?.createdAt || post?.date

  if (!value) {
    return 'Fresh draft'
  }

  const parsed = new Date(value)

  if (Number.isNaN(parsed.getTime())) {
    return 'Fresh draft'
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsed)
}

export const getPostReadTime = (post) => {
  const words = getPostContent(post).trim().split(/\s+/).filter(Boolean).length
  const minutes = Math.max(1, Math.ceil(words / 180))

  return `${minutes} min read`
}

export const isPostOwner = (post, user) => {
  if (!post || !user) {
    return false
  }

  const author = authorEntity(post)

  const postCandidates = [
    getPostOwnerId(post),
    post?.email,
    post?.authorEmail,
    getAuthorName(post),
    author?.email,
    author?.username,
    author?.name,
  ]
    .map(normalize)
    .filter(Boolean)

  const userCandidates = [
    user.id,
    user._id,
    user.userId,
    user.sub,
    user.email,
    user.username,
    user.name,
  ]
    .map(normalize)
    .filter(Boolean)

  return userCandidates.some((candidate) => postCandidates.includes(candidate))
}

export const extractPosts = (payload) => {
  if (Array.isArray(payload)) {
    return payload
  }

  if (Array.isArray(payload?.posts)) {
    return payload.posts
  }

  if (Array.isArray(payload?.data?.posts)) {
    return payload.data.posts
  }

  if (Array.isArray(payload?.data)) {
    return payload.data
  }

  return []
}

export const extractPost = (payload) => {
  const candidates = [payload?.post, payload?.data?.post, payload?.data, payload]

  return (
    candidates.find(
      (candidate) =>
        candidate &&
        typeof candidate === 'object' &&
        !Array.isArray(candidate) &&
        (candidate._id || candidate.id || candidate.title || candidate.content),
    ) ?? null
  )
}
