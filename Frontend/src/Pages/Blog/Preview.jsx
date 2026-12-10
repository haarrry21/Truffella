import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import './Preview.css'

const readFile = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader()
  reader.onload = () => resolve({ url: reader.result, type: file.type.startsWith('video/') ? 'video' : 'image', name: file.name })
  reader.onerror = reject
  reader.readAsDataURL(file)
})

const Preview = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { id } = useParams()
  const [title, setTitle] = useState(location.state?.post?.title || '')
  const [category, setCategory] = useState(location.state?.post?.category || 'Kitchen notes')
  const [excerpt, setExcerpt] = useState(location.state?.post?.excerpt || '')
  const [content, setContent] = useState(location.state?.post?.content || '')
  const [media, setMedia] = useState(location.state?.post?.media ? [{ url: location.state.post.media, type: location.state.post.mediaType || 'image', name: 'Story cover' }] : [])
  const [isPublished, setIsPublished] = useState(false)
  const isReadingPost = Boolean(id || location.state?.post)

  useEffect(() => {
    if (!id || location.state?.post) return
    try {
      const savedPost = JSON.parse(localStorage.getItem('truffella-posts') || '[]').find((post) => post.id === id)
      if (savedPost) {
        setTitle(savedPost.title)
        setCategory(savedPost.category)
        setExcerpt(savedPost.excerpt)
        setContent(savedPost.content)
        setMedia([{ url: savedPost.media, type: savedPost.mediaType, name: 'Story cover' }])
      }
    } catch {
      // Keep the editor available when storage is unavailable.
    }
  }, [id, location.state])

  const handleMedia = async (event) => {
    const files = Array.from(event.target.files || []).slice(0, 4)
    if (!files.length) return
    const selectedMedia = await Promise.all(files.map(readFile))
    setMedia(selectedMedia)
  }

  const publishPost = (event) => {
    event.preventDefault()
    if (!title.trim() || !content.trim() || !media.length) return

    const post = {
      id: `post-${Date.now()}`,
      title: title.trim(),
      category,
      excerpt: excerpt.trim() || content.trim().slice(0, 140),
      content: content.trim(),
      media: media[0].url,
      mediaType: media[0].type,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      author: 'Community contributor',
    }

    const savedPosts = JSON.parse(localStorage.getItem('truffella-posts') || '[]')
    localStorage.setItem('truffella-posts', JSON.stringify([post, ...savedPosts]))
    setIsPublished(true)
    setTimeout(() => navigate('/blog'), 900)
  }

  if (isReadingPost) {
    return (
      <main className="previewPage readingPage">
        <Link to="/blog" className="previewBack"><i className="ri-arrow-left-line" aria-hidden="true"></i> Back to journal</Link>
        <article className="storyArticle">
          <p className="previewEyebrow">{category}</p>
          <h1>{title}</h1>
          <p className="storyLead">{excerpt}</p>
          {media[0] && (media[0].type === 'video' ? <video className="storyMedia" src={media[0].url} controls /> : <img className="storyMedia" src={media[0].url} alt="" />)}
          <div className="storyContent"><p>{content}</p></div>
        </article>
      </main>
    )
  }

  return (
    <main className="previewPage">
      <div className="previewIntro">
        <Link to="/blog" className="previewBack"><i className="ri-arrow-left-line" aria-hidden="true"></i> Back to journal</Link>
        <p className="previewEyebrow">Your kitchen, your story</p>
        <h1>Publish a little sweetness.</h1>
        <p>Share a recipe, a celebration or a behind-the-scenes moment with the Truffella community.</p>
      </div>

      <div className="composerLayout">
        <form className="postComposer" onSubmit={publishPost}>
          <label>Story title<input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="The story behind your favorite dessert" required /></label>
          <label>Category<select value={category} onChange={(event) => setCategory(event.target.value)}><option>Kitchen notes</option><option>Recipes</option><option>Celebrations</option><option>Behind the bake</option></select></label>
          <label>Short introduction<textarea value={excerpt} onChange={(event) => setExcerpt(event.target.value)} placeholder="Give readers a reason to keep reading..." rows="3" /></label>
          <label>Your story<textarea value={content} onChange={(event) => setContent(event.target.value)} placeholder="Tell us about the moment, recipe or memory..." rows="9" required /></label>
          <div className="uploadArea"><label className="uploadButton" htmlFor="story-media"><i className="ri-upload-cloud-2-line" aria-hidden="true"></i> Upload images or videos</label><input id="story-media" type="file" accept="image/*,video/*" multiple onChange={handleMedia} /><small>Choose up to 4 files. The first one becomes your cover.</small></div>
          {media.length > 0 && <div className="mediaTray">{media.map((item) => <div className="mediaThumb" key={item.url}>{item.type === 'video' ? <video src={item.url} muted /> : <img src={item.url} alt="" />}<button type="button" onClick={() => setMedia((current) => current.filter((mediaItem) => mediaItem.url !== item.url))} aria-label={`Remove ${item.name}`}>×</button></div>)}</div>}
          <button className="publishButton" type="submit">{isPublished ? 'Published!' : 'Publish story'} <i className="ri-send-plane-line" aria-hidden="true"></i></button>
        </form>

        <aside className="livePreview"><p className="previewEyebrow">Live preview</p><div className="livePreviewMedia">{media[0] ? (media[0].type === 'video' ? <video src={media[0].url} controls /> : <img src={media[0].url} alt="Story preview" />) : <i className="ri-image-add-line" aria-hidden="true"></i>}</div><p className="blogCardMeta">{category} · Just now</p><h2>{title || 'Your story title'}</h2><p>{excerpt || 'Your introduction will appear here as you write.'}</p></aside>
      </div>
    </main>
  )
}

export default Preview
