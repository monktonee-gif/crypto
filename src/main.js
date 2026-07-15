const videos = [
  {
    creator: 'Maya Rose', handle: '@mayaglow', title: 'Five-minute glass skin base', tag: 'Skin prep', color: 'peach',
    likes: 12800, comments: 342, shares: 91, products: ['Dew primer', 'Tint serum', 'Cloud blush'],
  },
  {
    creator: 'Ari Luxe', handle: '@ariluxe', title: 'Chrome liner for night looks', tag: 'Eyes', color: 'violet',
    likes: 9400, comments: 218, shares: 64, products: ['Gel liner', 'Chrome pot', 'Lash lift'],
  },
  {
    creator: 'Nina Belle', handle: '@ninabelle', title: 'Soft glam bridal trial', tag: 'Tutorial', color: 'rose',
    likes: 22100, comments: 508, shares: 137, products: ['Silk foundation', 'Pearl highlight', 'Rose lip oil'],
  },
];

const trends = ['clean girl glow', 'festival gems', 'lip combo check', 'spf reapply', 'creator collab'];
const comments = [
  { name: 'Jules', text: 'That blush placement is perfect for round faces.' },
  { name: 'Sam', text: 'Saving this for my weekend routine!' },
  { name: 'Leah', text: 'Can you share the shade names?' },
];

const icon = (name) => `<span class="icon" aria-hidden="true">${name}</span>`;
const formatLikes = (likes) => `${(likes / 1000).toFixed(1)}k`;

function videoCard(video, index) {
  return `
    <article class="video-card" data-likes="${video.likes}">
      <div class="video-preview ${video.color}">
        <div class="phone-notch"></div>
        <div class="video-shine"></div>
        <button class="play-button" aria-label="Play ${video.title}">${icon('▶')}</button>
        <span class="video-tag">#${video.tag}</span>
        <div class="creator-badge">
          <div class="avatar">${video.creator[0]}</div>
          <div><strong>${video.creator}</strong><span>${video.handle}</span></div>
        </div>
      </div>
      <div class="video-content">
        <div>
          <p class="eyebrow">Featured look ${index + 1}</p>
          <h2>${video.title}</h2>
          <p class="description">Shop the products, join the conversation, and remix this cosmetic video with your own routine.</p>
        </div>
        <div class="product-row">${video.products.map((product) => `<span>${product}</span>`).join('')}</div>
        <div class="actions">
          <button class="stat-button like-button" aria-label="Like video">${icon('♡')}<span>${formatLikes(video.likes)}</span></button>
          <button class="stat-button" aria-label="Open comments">${icon('💬')}<span>${video.comments}</span></button>
          <button class="stat-button" aria-label="Share video">${icon('↗')}<span>${video.shares}</span></button>
          <button class="save-button">Save look</button>
        </div>
        <form class="comment-box">
          <input placeholder="Compliment, ask, or tag a friend..." />
          <button aria-label="Send comment">${icon('➤')}</button>
        </form>
      </div>
    </article>`;
}

function renderApp() {
  document.querySelector('#root').innerHTML = `
    <main>
      <nav class="topbar">
        <div class="brand">${icon('✦')} GlowShare</div>
        <div class="search">${icon('⌕')}<input placeholder="Search looks, creators, products" /></div>
        <div class="nav-actions"><button>${icon('🔔')}</button><button class="primary">${icon('+')} Post</button></div>
      </nav>
      <section class="hero">
        <div class="hero-copy">
          <p class="eyebrow">Cosmetic creator network</p>
          <h1>Share beauty videos, swap routines, and discover looks together.</h1>
          <p>GlowShare brings makeup artists, skincare fans, and cosmetic brands into one social feed built for short videos, comments, saves, remixes, and product discovery.</p>
          <div class="hero-actions"><button class="primary">${icon('⇧')} Upload your routine</button><button>Explore trends</button></div>
        </div>
        <aside class="community-card">
          ${icon('👥')}<h3>Live beauty rooms</h3>
          <p>Host watch parties, vote on looks, and invite friends to co-create tutorials.</p>
          <div class="avatars"><span>M</span><span>A</span><span>N</span><span>+</span></div>
        </aside>
      </section>
      <section class="layout">
        <div class="feed">${videos.map(videoCard).join('')}</div>
        <aside class="sidebar">
          <div class="panel"><h3>${icon('★')} Trending now</h3>${trends.map((trend) => `<button class="trend">#${trend}</button>`).join('')}</div>
          <div class="panel"><h3>${icon('💬')} Community buzz</h3>${comments.map((comment) => `<p class="mini-comment"><strong>${comment.name}</strong> ${comment.text}</p>`).join('')}</div>
        </aside>
      </section>
    </main>`;
}

renderApp();

document.addEventListener('click', (event) => {
  const like = event.target.closest('.like-button');
  if (like) {
    const card = like.closest('.video-card');
    const baseLikes = Number(card.dataset.likes);
    const active = like.classList.toggle('active');
    like.querySelector('span:last-child').textContent = formatLikes(baseLikes + (active ? 1 : 0));
  }

  const save = event.target.closest('.save-button');
  if (save) {
    save.classList.toggle('saved');
    save.textContent = save.classList.contains('saved') ? 'Saved' : 'Save look';
  }
});

document.addEventListener('submit', (event) => {
  if (event.target.matches('.comment-box')) {
    event.preventDefault();
    event.target.reset();
  }
});
