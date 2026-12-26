import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import data from "../data/posts.json";
import PostCard from "../components/PostCard.jsx";
import Pagination from "../components/Pagination.jsx";
import Icon from "../components/Icons.jsx";

const POSTS_PER_PAGE = 6;

function Blog() {
  const { posts, categories } = data;

  // الـ category ممكن يجي من اللينك (مثلا من الصفحة الرئيسية): /blog?category=بورتريه
  const [searchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get("category") || "الكل";

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(categoryFromUrl);
  const [view, setView] = useState("grid"); // grid | list
  const [currentPage, setCurrentPage] = useState(1);

  // لو اللينك اتغير (مثلا من الـ Footer) نحدّث التصنيف
  useEffect(() => {
    setCategory(categoryFromUrl);
    setCurrentPage(1);
  }, [categoryFromUrl]);

  // 1) الفلترة: بالـ category وبالبحث (في العنوان والوصف)
  const filteredPosts = posts.filter((post) => {
    const matchCategory = category === "الكل" || post.category === category;
    const text = search.trim().toLowerCase();
    const matchSearch =
      post.title.toLowerCase().includes(text) ||
      post.excerpt.toLowerCase().includes(text);
    return matchCategory && matchSearch;
  });

  // 2) الـ Pagination: نقسم النتايج كل 6 تدوينات
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const start = (currentPage - 1) * POSTS_PER_PAGE;
  const visiblePosts = filteredPosts.slice(start, start + POSTS_PER_PAGE);

  const hasFilters = category !== "الكل" || search.trim() !== "";

  function handleSearch(e) {
    setSearch(e.target.value);
    setCurrentPage(1);
  }

  function handleCategory(name) {
    setCategory(name);
    setCurrentPage(1);
  }

  function clearFilters() {
    setSearch("");
    setCategory("الكل");
    setCurrentPage(1);
  }

  function handlePageChange(page) {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      {/* شريط البحث والتصنيفات (بيفضل ثابت تحت الـ Navbar) */}
      <div className="filter-bar">
        <div className="container filter-bar-inner">
          <div className="search-box">
            <Icon name="search" size={22} />
            <input
              type="text"
              placeholder="ابحث في المقالات..."
              value={search}
              onChange={handleSearch}
            />
          </div>

          <div className="chips">
            <button
              className={category === "الكل" ? "chip active" : "chip"}
              onClick={() => handleCategory("الكل")}
            >
              جميع المقالات
            </button>
            {categories.map((cat) => (
              <button
                key={cat.name}
                className={category === cat.name ? "chip active" : "chip"}
                onClick={() => handleCategory(cat.name)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container blog-content">
        {/* عدد النتائج + تغيير العرض + مسح الفلاتر */}
        <div className="results-row">
          <p className="results-count">
            عرض <strong>{filteredPosts.length}</strong>{" "}
            {category === "الكل" ? "مقالة" : "مقالات في"}
            {category !== "الكل" && <span className="orange"> {category}</span>}
          </p>

          <div className="results-tools">
            <div className="view-toggle">
              <button
                className={view === "grid" ? "active" : ""}
                onClick={() => setView("grid")}
                title="عرض شبكي"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="3" y="3" width="8" height="8" rx="2" />
                  <rect x="13" y="3" width="8" height="8" rx="2" />
                  <rect x="3" y="13" width="8" height="8" rx="2" />
                  <rect x="13" y="13" width="8" height="8" rx="2" />
                </svg>
              </button>
              <button
                className={view === "list" ? "active" : ""}
                onClick={() => setView("list")}
                title="عرض قائمة"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                >
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>

            {hasFilters && (
              <button className="clear-btn" onClick={clearFilters}>
                ✕ مسح الفلاتر
              </button>
            )}
          </div>
        </div>

        {/* التدوينات */}
        {visiblePosts.length > 0 ? (
          <div className={view === "grid" ? "posts-grid" : "posts-list"}>
            {visiblePosts.map((post) => (
              <PostCard key={post.id} post={post} view={view} />
            ))}
          </div>
        ) : (
          <div className="empty">مفيش مقالات مطابقة للبحث</div>
        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </>
  );
}

export default Blog;
