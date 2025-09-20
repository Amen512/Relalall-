const form = document.getElementById("postForm");
const feed = document.getElementById("feed");

// تحميل المنشورات من LocalStorage
let posts = JSON.parse(localStorage.getItem("posts")) || [];

// دالة لعرض المنشورات
function renderPosts() {
  feed.innerHTML = "";
  posts.forEach(p => {
    const div = document.createElement("div");
    div.className = "post";
    div.innerHTML = `
      <strong>${p.username}</strong>
      <p>${p.caption}</p>
      ${p.imageUrl ? `<img src="${p.imageUrl}" alt="Post image">` : ""}
    `;
    feed.prepend(div); // آخر منشور يظهر في الأعلى
  });
}

// إضافة منشور جديد
form.addEventListener("submit", e => {
  e.preventDefault();
  const post = {
    username: document.getElementById("username").value,
    caption: document.getElementById("caption").value,
    imageUrl: document.getElementById("imageUrl").value
  };
  posts.push(post);
  localStorage.setItem("posts", JSON.stringify(posts));
  form.reset();
  renderPosts();
});

// أول تشغيل
renderPosts();