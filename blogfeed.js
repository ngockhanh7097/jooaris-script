// blogfeed.js – JOOARIS Blog Auto Loader
document.addEventListener("DOMContentLoaded", function() {
  const blogFeed = document.getElementById('blog-feed');
  const blogURL = "https://www.jooaris.com/2025/10/bi-quyet-giu-khach-tron-oi-cho-shop.html/feeds/posts/default?alt=json"; // <-- thay YOURBLOGNAME
  const maxPosts = 6;

  fetch(blogURL)
    .then(res => res.json())
    .then(data => {
      const entries = data.feed.entry || [];
      blogFeed.innerHTML = "";

      entries.slice(0, maxPosts).forEach(entry => {
        const title = entry.title.$t;
        const link = entry.link.find(l => l.rel === "alternate").href;
        const content = entry.content?.$t || entry.summary?.$t || "";
        const snippet = content.replace(/<[^>]+>/g, '').substring(0, 120) + "...";

        // Ảnh đại diện
        let image = "https://i.postimg.cc/jjqJYGSR/jooaris-thoi-trang-04.jpg";
        const imgMatch = content.match(/<img[^>]+src="([^">]+)"/);
        if (imgMatch) image = imgMatch[1];

        const article = `
          <article class='blog-post fade-in'>
            <img src='${image}' alt='${title}'/>
            <div class='blog-content'>
              <h3>${title}</h3>
              <p>${snippet}</p>
              <a href='${link}' class='read-more' target='_blank'>Đọc thêm →</a>
            </div>
          </article>
        `;
        blogFeed.insertAdjacentHTML("beforeend", article);
      });
    })
    .catch(err => {
      console.error("Không thể tải bài viết:", err);
      blogFeed.innerHTML = "<p style='color:#bbb;'>Không thể tải bài viết. Hãy kiểm tra lại link feed.</p>";
    });
});

