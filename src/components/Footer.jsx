import { useState } from "react";
import { Link } from "react-router-dom";
import data from "../data/posts.json";
import Icon from "./Icons.jsx";

function Footer() {
  const { siteInfo, categories } = data;
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (email.trim() === "") return;
    setDone(true);
    setEmail("");
  }

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">
            <span className="brand-box">ع</span>
            <h3>{siteInfo.name}</h3>
          </div>
          <p>{siteInfo.description}</p>
          <div className="socials">
            <a href={siteInfo.social.twitter} target="_blank" rel="noreferrer">
              <Icon name="x" size={20} />
            </a>
            <a href={siteInfo.social.github} target="_blank" rel="noreferrer">
              <Icon name="github" size={22} />
            </a>
            <a href={siteInfo.social.linkedin} target="_blank" rel="noreferrer">
              <Icon name="linkedin" size={22} />
            </a>
            <a href={siteInfo.social.youtube} target="_blank" rel="noreferrer">
              <Icon name="youtube" size={22} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="footer-title">استكشف</h4>
          <ul>
            <li>
              <Link to="/">الرئيسية</Link>
            </li>
            <li>
              <Link to="/blog">المدونة</Link>
            </li>
            <li>
              <Link to="/about">من نحن</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="footer-title">التصنيفات</h4>
          <ul>
            {categories.slice(0, 4).map((cat) => (
              <li key={cat.name}>
                <Link to={`/blog?category=${encodeURIComponent(cat.name)}`}>
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="footer-title">ابق على اطلاع</h4>
          <p>اشترك للحصول على أحدث المقالات والتحديثات.</p>
          {done ? (
            <p className="thanks">شكرًا لاشتراكك!</p>
          ) : (
            <form onSubmit={handleSubmit} className="footer-form">
              <input
                type="email"
                placeholder="أدخل بريدك الإلكتروني"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary">
                اشترك
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="copyright container">
        <span>
          © {new Date().getFullYear()} {siteInfo.name}. صنع بكل{" "}
          <span style={{ color: "var(--primary)" }}>♥</span> جميع الحقوق محفوظة
        </span>
        <span className="legal-links">
          <Link to="/privacy">سياسة الخصوصية</Link>
          <Link to="/terms">شروط الخدمة</Link>
        </span>
      </div>
    </footer>
  );
}

export default Footer;
