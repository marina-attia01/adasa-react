import { useState } from "react";
import data from "../data/posts.json";
import Icon from "./Icons.jsx";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  // مفيش Backend، فبنكتفي برسالة شكر
  function handleSubmit(e) {
    e.preventDefault();
    if (email.trim() === "") return;
    setDone(true);
    setEmail("");
  }

  const avatars = data.posts.slice(0, 3).map((p) => p.author);

  return (
    <section className="container section">
      <div className="newsletter">
        <div className="newsletter-icon">
          <Icon name="mail" size={38} />
        </div>
        <h2>
          اشترك في <span>نشرتنا الإخبارية</span>
        </h2>
        <p>احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>

        {done ? (
          <p className="thanks">شكرًا لاشتراكك!</p>
        ) : (
          <form onSubmit={handleSubmit} className="newsletter-form">
            <input
              type="email"
              placeholder="أدخل بريدك الإلكتروني"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary">
              اشترك الآن
            </button>
          </form>
        )}

        <div className="newsletter-note">
          <div className="avatars">
            {avatars.map((a) => (
              <img key={a.name} src={a.avatar} alt={a.name} />
            ))}
          </div>
          <span>
            انضم لـ <strong>+10,000</strong> مصور
          </span>
          <span className="dot">·</span>
          <span>بدون إزعاج</span>
          <span className="dot">·</span>
          <span>إلغاء الاشتراك في أي وقت</span>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
