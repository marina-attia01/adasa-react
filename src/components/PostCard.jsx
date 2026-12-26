import { Link } from "react-router-dom";
import Icon from "./Icons.jsx";
import { formatDate } from "../utils/formatDate.js";

// view = "grid" أو "list"
function PostCard({ post, view }) {
  return (
    <article className={view === "list" ? "card card-list" : "card"}>
      <Link to={`/blog/${post.slug}`} className="card-img">
        <img src={post.image} alt={post.title} loading="lazy" />
        <span className="badge">{post.category}</span>
      </Link>

      <div className="card-body">
        <div className="meta">
          <Icon name="clock" size={15} />
          <span>{post.readTime}</span>
          <span className="dot">•</span>
          <span>{formatDate(post.date)}</span>
        </div>

        <h3>
          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        <p>{post.excerpt}</p>

        <div className="card-footer">
          <div className="author">
            <img src={post.author.avatar} alt={post.author.name} />
            <div className="author-info">
              {post.author.name}
              <small>{post.author.role}</small>
            </div>
          </div>
          <Link
            to={`/blog/${post.slug}`}
            className="arrow-btn"
            title="اقرأ المزيد"
          >
            <Icon name="chevronLeft" size={20} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default PostCard;
