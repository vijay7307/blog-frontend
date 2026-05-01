import { useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { getApiErrorMessage } from '@/api/axios'
import PageShell from '@/components/PageShell'
import PostForm from '@/components/PostForm'
import { usePosts } from '@/context/PostContext'
import { getPostId } from '@/utils/post'

function CreatePost() {
  const navigate = useNavigate()
  const { createPost } = usePosts()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const handleSubmit = async (values) => {
    setIsSubmitting(true)
    setSubmitError('')

    try {
      const post = await createPost(values)
      toast.success('Post published successfully.')
      navigate(post ? `/post/${getPostId(post)}` : '/dashboard', { replace: true })
    } catch (error) {
      const message = getApiErrorMessage(error, 'Unable to publish your post.')
      setSubmitError(message)
      toast.error(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <PageShell className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-[#867870]">
          Create
        </p>
        <h1 className="mt-3 font-editorial text-5xl leading-none text-[#17120e]">
          Compose a new post.
        </h1>
      </div>

      <PostForm
        mode="create"
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        submitError={submitError}
      />
    </PageShell>
  )
}

export default CreatePost
