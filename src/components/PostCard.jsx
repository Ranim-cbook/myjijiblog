export default function PostCard({ post }) {
  return (
    <article className="post-card">
      <div className="card-img-wrap">
        <img src={post.image} alt={post.title} className="card-img" />
      </div>
      <div className="card-body">
        <span className="post-tag">{post.category}</span>
        <h3 className="card-title">{post.title}</h3>
        <p className="card-excerpt">{post.excerpt}</p>
        <div className="post-meta">
          <span>{post.author}</span>
          <span>·</span>
          <span>{post.date}</span>
          <span>·</span>
          <span>{post.readTime}</span>
        </div>
      </div>
    </article>
  );
}
