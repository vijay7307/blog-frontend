import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

function PostForm({
  mode = 'create',
  initialValues = { title: '', content: '' },
  onSubmit,
  isSubmitting,
  submitError,
  cancelTo = '/dashboard',
}) {
  const [formState, setFormState] = useState({
    title: initialValues.title || '',
    content: initialValues.content || '',
  })
  const [errors, setErrors] = useState({})

  const wordCount = useMemo(
    () => formState.content.trim().split(/\s+/).filter(Boolean).length,
    [formState.content],
  )
  const readTime = Math.max(1, Math.ceil(wordCount / 180))

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormState((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const nextErrors = {}

    if (!formState.title.trim()) {
      nextErrors.title = 'Title is required.'
    }

    if (!formState.content.trim()) {
      nextErrors.content = 'Content is required.'
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    await onSubmit({
      title: formState.title.trim(),
      content: formState.content.trim(),
    })
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <form onSubmit={handleSubmit} className="glass-panel space-y-6 p-6 sm:p-8">
        <div>
          <span className="badge-chip">
            {mode === 'edit' ? 'Editing story' : 'New publication'}
          </span>
          <h2 className="mt-4 font-editorial text-5xl leading-none text-[#17120e]">
            {mode === 'edit' ? 'Refine your draft.' : 'Publish a story with weight.'}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#5d534c]">
            Shape the narrative, tune the cadence, and let the preview update while
            you write.
          </p>
        </div>

        <div className="input-shell">
          <label htmlFor="post-title" className="text-sm font-medium text-[#3f3630]">
            Story title
          </label>
          <input
            id="post-title"
            name="title"
            type="text"
            className="input-field"
            placeholder="A title that earns attention"
            value={formState.title}
            onChange={handleChange}
          />
          {errors.title ? <p className="text-sm text-[#8f3d28]">{errors.title}</p> : null}
        </div>

        <div className="input-shell">
          <label
            htmlFor="post-content"
            className="text-sm font-medium text-[#3f3630]"
          >
            Story content
          </label>
          <textarea
            id="post-content"
            name="content"
            className="textarea-field"
            placeholder="Write with clarity, detail, and momentum..."
            value={formState.content}
            onChange={handleChange}
          />
          {errors.content ? (
            <p className="text-sm text-[#8f3d28]">{errors.content}</p>
          ) : null}
        </div>

        {submitError ? (
          <div className="rounded-3xl border border-[#8f3d28]/20 bg-[#8f3d28]/8 px-4 py-3 text-sm text-[#8f3d28]">
            {submitError}
          </div>
        ) : null}

        <div className="flex flex-wrap gap-3">
          <button type="submit" disabled={isSubmitting} className="btn-primary">
            {isSubmitting
              ? 'Saving...'
              : mode === 'edit'
                ? 'Update story'
                : 'Publish story'}
          </button>

          <Link to={cancelTo} className="btn-secondary">
            Cancel
          </Link>
        </div>
      </form>

      <aside className="paper-panel h-fit overflow-hidden p-6 sm:p-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <span className="badge-chip">Live preview</span>
          <span className="text-sm text-[#6b6058]">
            {wordCount} words · {readTime} min read
          </span>
        </div>

        <div className="rounded-[28px] bg-[linear-gradient(180deg,rgba(194,90,60,0.08),rgba(255,255,255,0.58))] p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-[#8a7b71]">
            Preview canvas
          </p>
          <h3 className="mt-5 font-editorial text-5xl leading-none text-[#17120e]">
            {formState.title || 'Your title appears here'}
          </h3>
          <p className="mt-5 whitespace-pre-line text-sm leading-7 text-[#5d534c]">
            {formState.content.trim()
              ? formState.content.slice(0, 580)
              : 'Start writing to see how the story will feel in the reader view.'}
          </p>
        </div>
      </aside>
    </div>
  )
}

export default PostForm
