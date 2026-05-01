import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate, useParams } from 'react-router-dom'
import { getApiErrorMessage } from '@/api/axios'
import Loader from '@/components/Loader'
import PageShell from '@/components/PageShell'
import PostForm from '@/components/PostForm'
import { useAuth } from '@/context/AuthContext'
import { usePosts } from '@/context/PostContext'
import { getPostContent, getPostId, isPostOwner } from '@/utils/post'

function EditPost() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { fetchPostById, updatePost } = usePosts()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    let isActive = true

    fetchPostById(id)
      .then((fetchedPost) => {
        if (isActive) {
          if (!fetchedPost) {
            setLoadError('The requested post could not be found.')
            return
          }

          setPost(fetchedPost)
        }
      })
      .catch((error) => {
        if (isActive) {
          setLoadError(getApiErrorMessage(error, 'Unable to load this post.'))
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

  const canEdit = post ? isPostOwner(post, user) : true

  useEffect(() => {
    if (post && !canEdit) {
      toast.error('You can only edit your own posts.')
      navigate('/dashboard', { replace: true })
    }
  }, [canEdit, navigate, post])

  const handleSubmit = async (values) => {
    setIsSubmitting(true)
    setSubmitError('')

    try {
      const updatedPost = await updatePost(id, values)
      toast.success('Post updated.')
      navigate(`/post/${getPostId(updatedPost) || id}`, { replace: true })
    } catch (error) {
      const message = getApiErrorMessage(error, 'Unable to update this post.')
      setSubmitError(message)
      toast.error(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (loading) {
    return <Loader label="Loading your draft..." fullScreen />
  }

  if (loadError) {
    return (
      <PageShell>
        <div className="rounded-[28px] border border-[#8f3d28]/20 bg-[#8f3d28]/8 px-5 py-4 text-sm text-[#8f3d28]">
          {loadError}
        </div>
      </PageShell>
    )
  }

  if (!post || !canEdit) {
    return <Loader label="Checking post access..." fullScreen />
  }

  return (
    <PageShell className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-[#867870]">Edit</p>
        <h1 className="mt-3 font-editorial text-5xl leading-none text-[#17120e]">
          Rework your published draft.
        </h1>
      </div>

      <PostForm
        mode="edit"
        initialValues={{
          title: post?.title || '',
          content: getPostContent(post),
        }}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        submitError={submitError}
      />
    </PageShell>
  )
}

export default EditPost
