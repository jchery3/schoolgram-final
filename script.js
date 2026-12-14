// ===== DAY 4: THE DATA =====
// Every post is an OBJECT. All the posts live in an ARRAY.
const starterPosts = [
  {
    id: 1,
    username: "robotics_club",
    location: "Room 214",
    image: "images/robotics.jpg",
    caption: "Our bot made it to regionals! 🏆",
    likes: 24,
    liked: false,
    time: "2 hours ago"
  },
  {
    id: 2,
    username: "student_council",
    location: "Main Gym",
    image: "images/pep-rally.jpg",
    caption: "Pep rally Friday. Wear school colors! 💜💛",
    likes: 87,
    liked: false,
    time: "5 hours ago"
  },
  {
    id: 3,
    username: "art_dept",
    location: "Art Wing",
    image: "images/art-show.jpg",
    caption: "Spring art show is up. Come see it after school 🎨",
    likes: 41,
    liked: false,
    time: "1 day ago"
  },
  {
    id: 4,
    username: "lions_soccer",
    location: "North Field",
    image: "images/soccer.jpg",
    caption: "3-1 win tonight! Thanks for coming out ⚽",
    likes: 63,
    liked: false,
    time: "2 days ago"
  }
];

// ===== DAY 5: SAVE + LOAD =====
const MY_USERNAME = "your_name";   // put your username here!

function savePosts() {
  localStorage.setItem("hallway-posts", JSON.stringify(posts));
}

function loadPosts() {
  const saved = localStorage.getItem("hallway-posts");
  if (saved) {
    return JSON.parse(saved);
  }
  return starterPosts;
}

let posts = loadPosts();

// ===== DAY 4: DRAW THE FEED =====
const feed = document.querySelector("#feed");

function createPostHTML(post) {
  let heart = "♡";
  let likedClass = "";
  if (post.liked) {
    heart = "♥";
    likedClass = "liked";
  }

  return `
    <article class="post" data-id="${post.id}">
      <div class="post-header">
        <div class="avatar">${post.username[0].toUpperCase()}</div>
        <div>
          <p class="username">${post.username}</p>
          <p class="location">${post.location}</p>
        </div>
      </div>
      <div class="img-wrap">
        <img class="post-img" src="${post.image}" alt="${post.caption}">
        <div class="big-heart">♥</div>
      </div>
      <div class="post-actions">
        <button class="like-btn ${likedClass}">${heart}</button>
        <button class="icon-btn">💬</button>
        <button class="icon-btn">➤</button>
      </div>
      <p class="likes"><span class="like-count">${post.likes}</span> likes</p>
      <p class="caption"><strong>${post.username}</strong> ${post.caption}</p>
      <p class="time">${post.time}</p>
    </article>
  `;
}

function renderFeed() {
  feed.innerHTML = "";
  posts.forEach(function (post) {
    feed.innerHTML += createPostHTML(post);
  });
}

// ===== DAY 4: LIKES (data first, then the screen) =====
function toggleLike(postEl) {
  const id = Number(postEl.dataset.id);
  const post = posts.find(function (p) {
    return p.id === id;
  });

  // 1. update the DATA
  post.liked = !post.liked;
  if (post.liked) {
    post.likes = post.likes + 1;
  } else {
    post.likes = post.likes - 1;
  }

  // 2. update the SCREEN (just this one post)
  const button = postEl.querySelector(".like-btn");
  button.classList.toggle("liked");
  if (post.liked) {
    button.textContent = "♥";
  } else {
    button.textContent = "♡";
  }
  postEl.querySelector(".like-count").textContent = post.likes;

  savePosts();   // Day 5
}

// One listener on the whole feed catches clicks on ANY like button
feed.addEventListener("click", function (event) {
  const likeBtn = event.target.closest(".like-btn");
  if (likeBtn) {
    toggleLike(likeBtn.closest(".post"));
  }
});

// Double-click a photo to like it
feed.addEventListener("dblclick", function (event) {
  if (event.target.classList.contains("post-img")) {
    const postEl = event.target.closest(".post");
    const button = postEl.querySelector(".like-btn");

    if (!button.classList.contains("liked")) {
      toggleLike(postEl);
    }

    const bigHeart = postEl.querySelector(".big-heart");
    bigHeart.classList.add("show");
    setTimeout(function () {
      bigHeart.classList.remove("show");
    }, 800);
  }
});

// ===== DAY 5: NEW POST FORM =====
const addBtn = document.querySelector("#add-btn");
const newPostBox = document.querySelector("#new-post");
const form = document.querySelector("#post-form");
const imageChoice = document.querySelector("#image-choice");
const preview = document.querySelector("#preview");
const captionInput = document.querySelector("#caption-input");
const cancelBtn = document.querySelector("#cancel-btn");

addBtn.addEventListener("click", function () {
  newPostBox.classList.remove("hidden");
});

cancelBtn.addEventListener("click", function () {
  newPostBox.classList.add("hidden");
});

imageChoice.addEventListener("change", function () {
  preview.src = imageChoice.value;
});

form.addEventListener("submit", function (event) {
  event.preventDefault();   // stop the page from reloading

  const newPost = {
    id: Date.now(),
    username: MY_USERNAME,
    location: "Hallway",
    image: imageChoice.value,
    caption: captionInput.value,
    likes: 0,
    liked: false,
    time: "Just now"
  };

  posts.unshift(newPost);   // add to the FRONT of the array
  savePosts();
  renderFeed();

  form.reset();
  preview.src = imageChoice.value;
  newPostBox.classList.add("hidden");
});

// ===== START THE APP =====
renderFeed();
