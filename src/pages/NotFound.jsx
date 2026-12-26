import { Link } from "react-router-dom";
import Icon from "../components/Icons.jsx";

function NotFound() {
  return (
    <section className="nf-page">
      <div className="container">
        <h1 className="nf-code">404</h1>

        <div className="nf-circle">
          <Icon name="sad" size={60} />
        </div>

        <h2>عفواً! الصفحة غير موجودة</h2>
        <p>
          الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار
          الصحيح.
        </p>

        <div className="nf-buttons">
          <Link to="/" className="btn btn-primary">
            <Icon name="home" size={22} /> الذهاب للرئيسية
          </Link>
          <Link to="/blog" className="btn btn-outline">
            <Icon name="news" size={22} /> تصفح المقالات
          </Link>
        </div>

        <div className="nf-helpful">
          <span>قد تجد هذه مفيدة:</span>
          <div className="nf-links">
            <Link to="/blog">المدونة</Link>
            <span className="dot">·</span>
            <Link to="/about">من نحن</Link>
            <span className="dot">·</span>
            <Link to="/privacy">الخصوصية</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
