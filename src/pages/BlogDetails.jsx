import { useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import data from "../data/posts.json";
import Icon from "../components/Icons.jsx";
import { formatDate, formatShortDate } from "../utils/formatDate.js";

function BlogDetails() {
  // بنجيب الـ slug من اللينك: /blog/:slug
  const { slug } = useParams();
  const [copied, setCopied] = useState(false);

  const post = data.posts.find((p) => p.slug === slug);

  // لو التدوينة مش موجودة نوديه على صفحة الـ 404
  if (!post) {
    return <Navigate to="/404" replace />;
  }

  // المحتوى نص: الفقرات مفصولة بسطر فاضي، والعناوين بتبدأ بـ ##
  const blocks = post.content.split("\n\n");

  // فهرس المقال: كل العناوين (##) مع رقم لكل واحد
  const headings = blocks
    .map((block, index) => ({ block, index }))
    .filter((item) => item.block.startsWith("## "))
    .map((item) => ({
      id: `section-${item.index}`,
      title: item.block.replace("## ", ""),
    }));

  // مقالات قد تعجبك: من نفس التصنيف الأول، وبعدين أي مقالات تانية لحد 3
  const sameCategory = data.posts.filter(
    (p) => p.category === post.category && p.id !== post.id
  );
  const others = data.posts.filter(
    (p) => p.category !== post.category && p.id !== post.id
  );
  const related = [...sameCategory, ...others].slice(0, 3);

  function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  }

  // روابط المشاركة
  const pageUrl = window.location.href;
  const shareText = encodeURIComponent(post.title);
  const shareUrl = encodeURIComponent(pageUrl);

  function copyLink() {
    navigator.clipboard.writeText(pageUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <>
      {/* ===== الهيرو: صورة المقال في الخلفية ===== */}
      <section
        className="post-hero"
        style={{ backgroundImage: `url(${post.image})` }}
      >
        <div className="container post-hero-inner">
          <nav className="breadcrumb">
            <Link to="/" title="الرئيسية">
              <Icon name="home" size={20} />
            </Link>
            <Icon name="chevronLeft" size={16} />
            <Link to="/blog">المدونة</Link>
            <Icon name="chevronLeft" size={16} />
            <Link
              to={`/blog?category=${encodeURIComponent(post.category)}`}
              className="orange"
            >
              {post.category}
            </Link>
          </nav>

          <div className="post-hero-content">
            <div className="post-hero-meta">
              <span className="cat-pill">{post.category}</span>
              <span className="meta-item">
                <Icon name="calendar" size={18} /> {formatDate(post.date)}
              </span>
              <span className="meta-item">
                <Icon name="clock" size={18} /> {post.readTime}
              </span>
            </div>

            <h1>{post.title}</h1>

            <div className="author-chip">
              <img src={post.author.avatar} alt={post.author.name} />
              <div>
                <strong>{post.author.name}</strong>
                <small>{post.author.role}</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== المحتوى + السايد بار ===== */}
      <div className="container post-layout">
        <article className="post-main">
          <blockquote className="post-quote">“{post.excerpt}”</blockquote>

          <div className="post-body">
            {blocks.map((block, index) =>
              block.startsWith("## ") ? (
                <h2 key={index} id={`section-${index}`}>
                  <span className="icon-box">
                    <Icon name="camera" size={24} />
                  </span>
                  {block.replace("## ", "")}
                </h2>
              ) : (
                <p key={index}>{block}</p>
              )
            )}
          </div>

          {/* الوسوم */}
          <div className="info-card">
            <div className="info-card-head">
              <span className="icon-box sm">
                <Icon name="tag" size={22} />
              </span>
              <h3>الوسوم</h3>
            </div>
            <div className="post-tags">
              {post.tags.map((tag) => (
                <span key={tag} className="post-tag">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* المشاركة */}
          <div className="info-card share-card">
            <div className="info-card-head">
              <span className="icon-box sm">
                <Icon name="share" size={22} />
              </span>
              <h3>شارك المقال</h3>
            </div>
            <div className="share-buttons">
              <a
                href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
                target="_blank"
                rel="noreferrer"
                title="X"
              >
                <Icon name="x" size={20} />
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                target="_blank"
                rel="noreferrer"
                title="LinkedIn"
              >
                <Icon name="linkedin" size={20} />
              </a>
              <a
                href={`https://wa.me/?text=${shareText}%20${shareUrl}`}
                target="_blank"
                rel="noreferrer"
                title="WhatsApp"
              >
                <Icon name="whatsapp" size={20} />
              </a>
              <button onClick={copyLink} title="نسخ الرابط">
                <Icon name={copied ? "check" : "link"} size={20} />
              </button>
            </div>
          </div>

          {/* الكاتب */}
          <div className="info-card author-card">
            <img src={post.author.avatar} alt={post.author.name} />
            <div>
              <small>كاتب المقال</small>
              <h3>{post.author.name}</h3>
              <span className="role">{post.author.role}</span>
              <p>
                {post.author.role} شغوف بمشاركة المعرفة والخبرات في عالم
                التصوير الفوتوغرافي.
              </p>
            </div>
          </div>
        </article>

        <aside className="post-sidebar">
          {/* محتويات المقال */}
          <div className="side-card">
            <div className="info-card-head">
              <span className="icon-box sm">
                <Icon name="list" size={22} />
              </span>
              <h3>محتويات المقال</h3>
            </div>
            <ul className="toc">
              {headings.map((h, i) => (
                <li key={h.id}>
                  <button onClick={() => scrollToSection(h.id)}>
                    <span className="num">{i + 1}</span>
                    {h.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* تاريخ النشر ووقت القراءة */}
          <div className="side-card stat-tiles">
            <div className="tile">
              <Icon name="calendar" size={24} />
              <strong>{formatShortDate(post.date)}</strong>
              <small>تاريخ النشر</small>
            </div>
            <div className="tile">
              <Icon name="clock" size={24} />
              <strong>{post.readTime}</strong>
              <small>وقت القراءة</small>
            </div>
          </div>

          {/* اشتراك */}
          <div className="side-card cta-card">
            <span className="icon-box lg">
              <Icon name="mail" size={28} />
            </span>
            <h3>لا تفوّت جديدنا</h3>
            <p>اشترك للحصول على أحدث المقالات</p>
            <Link to="/blog" className="btn btn-primary">
              تصفح المزيد
            </Link>
          </div>
        </aside>
      </div>

      {/* ===== مقالات قد تعجبك ===== */}
      <section className="container related-section">
        <div className="related-head">
          <div className="related-title">
            <span className="icon-box">
              <Icon name="images" size={26} />
            </span>
            <div>
              <h2>مقالات قد تعجبك</h2>
              <p>استكشف المزيد من المحتوى المميز</p>
            </div>
          </div>
          <Link to="/blog" className="read-more">
            <Icon name="arrowLeft" size={18} /> عرض الكل
          </Link>
        </div>

        <div className="related-grid">
          {related.map((p) => (
            <Link key={p.id} to={`/blog/${p.slug}`} className="mini-card">
              <div className="mini-img">
                <img src={p.image} alt={p.title} loading="lazy" />
                <span className="cat-pill sm">{p.category}</span>
              </div>
              <div className="mini-body">
                <h3>{p.title}</h3>
                <div className="mini-footer">
                  <div className="mini-author">
                    <img src={p.author.avatar} alt={p.author.name} />
                    {p.author.name}
                  </div>
                  <span>{p.readTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

export default BlogDetails;
