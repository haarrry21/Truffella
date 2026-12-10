import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './Blog.css'
import heroImage from '../../assets/scroll5.jpg'
import truffleImage from '../../assets/Rec1.jpg'
import cakeImage from '../../assets/Rec2.jpg'

const starterPosts = [
  {
    id: 'starter-1',
    title: 'The little rituals behind a perfect truffle',
    category: 'Behind the bake',
    excerpt: 'From the first glossy swirl to the final dusting, discover how our chocolatiers build a bite worth slowing down for.',
    content: 'Every Truffella truffle begins with patience. We temper, rest and finish each piece by hand so the texture stays silky and the flavor unfolds slowly.',
    media: truffleImage,
    mediaType: 'image',
    date: 'June 12, 2026',
    author: 'The Truffella kitchen',
  },
  {
    id: 'starter-2',
    title: 'A celebration table in three sweet layers',
    category: 'Entertaining',
    excerpt: 'A simple guide to pairing petite cakes, fresh fruit and a little sparkle for your next gathering.',
    content: 'Start with color, add contrasting textures and leave room for an unexpected favorite. A celebration table should feel generous, not overly planned.',
    media: cakeImage,
    mediaType: 'image',
    date: 'May 28, 2026',
    author: 'Mira Shah',
  },
]

const Blog = () => {
  const [posts, setPosts] = useState(starterPosts)

  useEffect(() => {
    try {
      const savedPosts = JSON.parse(localStorage.getItem('truffella-posts'))
      if (Array.isArray(savedPosts)) setPosts([...savedPosts, ...starterPosts])
    } catch {
      setPosts(starterPosts)
    }
  }, [])

  return (
    <main className="blogPage">
      <section className="blogHero">
        <div>
          <p className="blogEyebrow">The Truffella journal</p>
          <h1>Sweet stories, made slowly.</h1>
          <p>Notes from our kitchen, guides for beautiful gatherings and the little details that make dessert memorable.</p>
          <Link to="/blog/preview" className="blogPrimaryButton">Share your story <i className="ri-arrow-right-line" aria-hidden="true"></i></Link>
        </div>
        <div className="blogHeroImage"><img src={heroImage} alt="A beautifully arranged dessert table" /></div>
      </section>

      <section className="blogFeed" aria-labelledby="journal-title">
        <div className="sectionHeading">
          <div><p className="blogEyebrow">Fresh from the oven</p><h2 id="journal-title">Latest stories</h2></div>
          <span>{posts.length} stories</span>
        </div>
        <div className="blogGrid">
          {posts.map((post) => (
            <article className="blogCard" key={post.id}>
              <div className="blogCardMedia">
                {post.mediaType === 'video' ? <video src={post.media} muted playsInline controls /> : <img src={post.media} alt="" />}
                <span>{post.category}</span>
              </div>
              <div className="blogCardBody">
                <p className="blogCardMeta">{post.date} · {post.author}</p>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <Link to={`/blog/preview/${post.id}`} state={{ post }}>Read story <i className="ri-arrow-right-line" aria-hidden="true"></i></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Blog
