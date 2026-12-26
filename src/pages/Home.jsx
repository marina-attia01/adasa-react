import { Link } from "react-router-dom";
import data from "../data/posts.json";
import PostCard from "../components/PostCard.jsx";
import Newsletter from "../components/Newsletter.jsx";
import Icon from "../components/Icons.jsx";
import { formatDate } from "../utils/formatDate.js";

// أيقونة لكل تصنيف
const categoryIcons = {
  إضاءة: "sun",
  بورتريه: "user",
  "مناظر طبيعية": "mountain",
  تقنيات: "sliders",
  معدات: "camera",
};

function Home() {
  const { posts, categories } = data;

  const featuredPosts = posts.filter((post) => post.featured);
  // أحدث 3 تدوينات (غير المميزة)
  const latestPosts = posts.filter((post) => !post.featured).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <h1>
            اكتشف <span className="orange">فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>
          <p>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>
          <div className="hero-buttons">
            <Link to="/blog" className="btn btn-primary">
              <Icon name="arrowLeft" size={20} /> استكشف المقالات
            </Link>
            <Link to="/about" className="btn btn-outline">
              <Icon name="info" size={20} /> اعرف المزيد
            </Link>
          </div>

          <div className="stats">
            <div className="stat">
              <Icon name="news" size={30} />
              <strong>+50</strong>
              <span>مقالة</span>
            </div>
            <div className="stat">
              <Icon name="users" size={30} />
              <strong>+10 ألف</strong>
              <span>قارئ</span>
            </div>
            <div className="stat">
              <Icon name="folder" size={30} />
              <strong>4</strong>
              <span>تصنيفات</span>
            </div>
            <div className="stat">
              <Icon name="pen" size={30} />
              <strong>6</strong>
              <span>كاتب</span>
            </div>
          </div>
        </div>
      </section>

      {/* مقالات مختارة */}
      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">مميز</span>
            <h2 className="section-title">مقالات مختارة</h2>
            <p className="section-sub">محتوى منتقى لبدء رحلة تعلمك</p>
          </div>
          <Link to="/blog" className="btn btn-primary btn-sm">
            عرض الكل <Icon name="chevronLeft" size={18} />
          </Link>
        </div>

        <div className="featured-list">
          {featuredPosts.map((post) => (
            <article key={post.id} className="featured">
              <div className="featured-body">
                <div className="meta">
                  <span className="pill">{post.category}</span>
                  <Icon name="clock" size={15} />
                  <span>{post.readTime}</span>
                </div>
                <h3>
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p>{post.excerpt}</p>
                <div className="card-footer">
                  <div className="author">
                    <span className="avatar-wrap">
                      <img src={post.author.avatar} alt={post.author.name} />
                    </span>
                    <div className="author-info">
                      {post.author.name}
                      <small>{formatDate(post.date)}</small>
                    </div>
                  </div>
                  <Link to={`/blog/${post.slug}`} className="read-more">
                    <Icon name="arrowLeft" size={18} /> اقرأ المقال
                  </Link>
                </div>
              </div>
              <Link to={`/blog/${post.slug}`} className="featured-img">
                <img src={post.image} alt={post.title} />
                <span className="star-badge">
                  مميز <Icon name="star" size={14} />
                </span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* التصنيفات */}
      <section className="section container">
        <div className="center">
          <span className="eyebrow">التصنيفات</span>
          <h2 className="section-title">استكشف حسب الموضوع</h2>
          <p className="section-sub">اعثر على محتوى مصمم حسب اهتماماتك</p>
        </div>
        <div className="categories-grid">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/blog?category=${encodeURIComponent(cat.name)}`}
              className="category-box"
            >
              <div className="category-icon">
                <Icon name={categoryIcons[cat.name]} size={26} />
              </div>
              <h3>{cat.name}</h3>
              <span>{cat.count} مقالة</span>
            </Link>
          ))}
        </div>
      </section>

      {/* أحدث المقالات */}
      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">الأحدث</span>
            <h2 className="section-title">أحدث المقالات</h2>
            <p className="section-sub">محتوى جديد طازج من المطبعة</p>
          </div>
          <Link to="/blog" className="read-more">
            <Icon name="arrowLeft" size={18} /> عرض جميع المقالات
          </Link>
        </div>
        <div className="posts-grid">
          {latestPosts.map((post) => (
            <PostCard key={post.id} post={post} view="grid" />
          ))}
        </div>
      </section>

      <Newsletter />
    </>
  );
}

export default Home;
