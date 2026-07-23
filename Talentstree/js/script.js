// Header
fetch("includes/header.html")
.then(response => response.text())
.then(data => {
    document.getElementById("header").innerHTML = data;
});

// Contact
fetch("includes/contact.html")
.then(response => response.text())
.then(data => {
    document.getElementById("section").innerHTML = data;
});

// Footer
fetch("includes/footer.html")
.then(response => response.text())
.then(data => {
    document.getElementById("footer").innerHTML = data;
});


    // Industries toggle
    const indButtons = document.querySelectorAll('.ind-btn');
    const indPanels = document.querySelectorAll('.ind-panel');
    indButtons.forEach(btn => btn.addEventListener('click', () => {
      indButtons.forEach(b => b.classList.remove('active'));
      indPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.getAttribute('data-ind');
      const panel = document.querySelector('.ind-panel[data-panel="' + target + '"]');
      if (panel) panel.classList.add('active');
    }));

    // Tech stack tabs
    const stackTabs = document.querySelectorAll('.stack-tab');
    const stackChips = document.querySelectorAll('.stack-chip');
    stackTabs.forEach(tab => tab.addEventListener('click', () => {
      stackTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.getAttribute('data-cat');
      stackChips.forEach(chip => {
        if (cat === 'all' || chip.getAttribute('data-cat') === cat) {
          chip.classList.add('show');
        } else {
          chip.classList.remove('show');
        }
      });
    }));

    
    const feedbacks = [
    {name:"Ankit Jain",role:"CTO, NJ Group Singapore",text:"The Talentstree's software development team are excellent. We often collaborate with them on various projects, ranging in complexity from easy to sophisticated, and they do an excellent job. Communication flows easily and frequently. The team is dependable, quick to act, and responsive. They always look for the finest solutions to a problem or unexpected event.",av:"https://randomuser.me/api/portraits/men/32.jpg"},
    {name:"Sarah Williams",role:"Product Head, Bloomtech",text:"Working with Talentstree has been a game-changer. Their attention to detail and delivery timelines are impressive.",av:"https://randomuser.me/api/portraits/women/44.jpg"},
    {name:"Rahul Mehta",role:"Founder, Finlytics",text:"Reliable, technically sound and genuinely invested in our success. Highly recommend for serious builds.",av:"https://randomuser.me/api/portraits/men/45.jpg"},
    {name:"Priya Sharma",role:"COO, HealthNest",text:"Delivered a complex healthcare platform on time with zero critical bugs post-launch. Outstanding work.",av:"https://randomuser.me/api/portraits/women/68.jpg"},
    {name:"John Carter",role:"CEO, Vertex Retail",text:"Their scrum approach and transparent communication kept the entire project on rails. Great team.",av:"https://randomuser.me/api/portraits/men/76.jpg"}
  ];
  let fbi = 0;
  const $ = id => document.getElementById(id);
  function renderFb(){
    const f = feedbacks[fbi];
    $('fbAv').src = f.av; $('fbText').textContent = f.text;
    $('fbName').textContent = f.name; $('fbRole').textContent = f.role;
    document.querySelectorAll('#fbDots span').forEach((d,i)=>d.classList.toggle('active',i===fbi));
  }
  function fbNext(){ fbi=(fbi+1)%feedbacks.length; renderFb(); }
  function fbPrev(){ fbi=(fbi-1+feedbacks.length)%feedbacks.length; renderFb(); }
  $('fbDots').innerHTML = feedbacks.map((_,i)=>`<span onclick="fbi=${i};renderFb()"></span>`).join('');
  $('fbAvatars').innerHTML = feedbacks.map(f=>`<img src="${f.av}" alt="${f.name}"/>`).join('');
  renderFb();

  // Tech news tabs
  const news = {
    technology:[
      {tag:"Technology",title:"The Newest ChatGPT Image Generator: Ghibli Art and Beyond",date:"14 April",img:"https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800"},
      {tag:"Technology",title:"Studio Ghibli Art in Digital Media: Can AI Truly Capture Its Magic?",date:"31 March",img:"https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800"},
      {tag:"Technology",title:"Top 5 Skills to Look for When Hiring a ChatGPT Developer",date:"27 March",img:"https://images.unsplash.com/photo-1518770660439-4636190af475?w=800"}
    ],
    industries:[
      {tag:"Industry",title:"Studio Ghibli Art in Digital Media: Can AI Truly Capture Its Magic?",date:"31 March",img:"https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800"},
      {tag:"Industry",title:"Chetu Alternatives: Why HireDeveloper.dev is Your Ideal Partner",date:"15 October",img:"https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=800"},
      {tag:"Industry",title:"Top Skills For Node.js Developers in 2024",date:"14 May",img:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800"}
    ],
    company:[
      {tag:"Company",title:"Senior-Looking, Junior-Performing: The Hiring Illusion That Costs Startups Millions",date:"10 June",img:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800"},
      {tag:"Company",title:"The Most In-Demand Programming Languages and Frameworks in 2025",date:"30 January",img:"https://images.unsplash.com/photo-1550439062-609e1531270e?w=800"},
      {tag:"Company",title:"Best Practices for Hiring Full-Stack JavaScript Developers in USA",date:"20 November",img:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"}
    ]
  };
  news.all = [...news.technology, ...news.industries, ...news.company].slice(0,6);
  function renderNews(cat){
    const items = news[cat] || [];
    $('newsGrid').innerHTML = items.map(n=>`
      <article class="news-card">
        <div class="news-thumb" style="background-image:url('${n.img}')"><span class="news-tag">${n.tag}</span></div>
        <div class="news-body">
          <h4>${n.title}</h4>
          <div class="news-meta"><span>${n.date}</span><span class="arrow">→</span></div>
        </div>
      </article>`).join('');
  }
  document.querySelectorAll('#newsTabs button').forEach(b=>{
    b.addEventListener('click',()=>{
      document.querySelectorAll('#newsTabs button').forEach(x=>x.classList.remove('active'));
      b.classList.add('active'); renderNews(b.dataset.cat);
    });
  });
  renderNews('company');

  const tabData = [
    { title: 'Reputation', text: "We make every effort to guarantee the project's success and deliver solutions on time for our clients. As a young, dynamic team, establishing a solid reputation is paramount." },
    { title: 'Respect', text: "We treat every client, colleague, and partner with genuine respect. Diverse ideas make better products." },
    { title: 'Transparency', text: "Open communication and clear reporting keep every stakeholder aligned throughout the project." },
    { title: 'A Positive Attitude', text: "A can-do mindset drives us through every challenge and keeps our team energized." },
    { title: 'Proactive', text: "We anticipate needs and act before problems arise, delivering value beyond expectations." }
  ];
  const tabs = document.querySelectorAll('.tab');
  const content = document.getElementById('tab-content');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.classList.remove('active'));
    t.classList.add('active');
    const d = tabData[t.dataset.tab];
    content.innerHTML = `<h3>${d.title}</h3><p>${d.text}</p>`;
  }));

  // Testimonials toggle
  const testimonials = [
    { name: 'Ankit Jain', role: 'CTO, NJ Group Singapore', img: 'https://randomuser.me/api/portraits/men/32.jpg',
      text: "The Rightbyte's software development team are excellent. We often collaborate with them on various projects, ranging in complexity from easy to sophisticated, and they do an excellent job. Communication flows easily and frequently. The team is dependable, quick to act, and responsive." },
    { name: 'Sarah Mitchell', role: 'Product Head, FinEdge', img: 'https://randomuser.me/api/portraits/women/44.jpg',
      text: "Working with Rightbyte transformed our product roadmap. Their engineers understood our domain quickly and delivered scalable features weeks ahead of schedule. True partners, not just vendors." },
    { name: 'Rahul Verma', role: 'Founder, LogiTrack', img: 'https://randomuser.me/api/portraits/men/68.jpg',
      text: "From day one, the Rightbyte team acted as an extension of our own. Their transparency, code quality, and proactive suggestions saved us significant time and cost." },
    { name: 'Emily Chen', role: 'VP Engineering, HealthOS', img: 'https://randomuser.me/api/portraits/women/65.jpg',
      text: "Rightbyte delivered a HIPAA-ready platform that our compliance team praised. Their attention to security detail and clean architecture set them apart." },
    { name: 'David O\'Connor', role: 'CEO, RetailSpring', img: 'https://randomuser.me/api/portraits/men/85.jpg',
      text: "A team that truly cares. They challenged our assumptions, proposed better UX flows, and shipped a beautiful, fast storefront. Highly recommended." }
  ];
  const avatarsEl = document.getElementById('test-avatars');
  const dotsEl = document.getElementById('test-dots');
  const nameEl = document.getElementById('test-name');
  const roleEl = document.getElementById('test-role');
  const textEl = document.getElementById('test-text');
  const avatarEl = document.getElementById('test-avatar');

  testimonials.forEach((t, i) => {
    const a = document.createElement('div');
    a.className = 'av' + (i === 0 ? ' active' : '');
    a.style.backgroundImage = `url('${t.img}')`;
    a.addEventListener('click', () => select(i));
    avatarsEl.appendChild(a);
    const d = document.createElement('span');
    if (i === 0) d.className = 'active';
    d.addEventListener('click', () => select(i));
    dotsEl.appendChild(d);
  });

  function select(i) {
    const t = testimonials[i];
    nameEl.textContent = t.name;
    roleEl.textContent = t.role;
    textEl.textContent = t.text;
    avatarEl.style.backgroundImage = `url('${t.img}')`;
    [...avatarsEl.children].forEach((c, j) => c.classList.toggle('active', i === j));
    [...dotsEl.children].forEach((c, j) => c.classList.toggle('active', i === j));
  }
  select(0);

  const feedbacks = [
    { title: "Great Work Place !!!!", body: "Rightbyte prioritizes employee well-being by promoting a healthy work-life balance and offering various employee involvement opportunities. Overall, it has been a truly inspirational experience to work here.", name: "Aryan", role: "Android Developer", img: "https://randomuser.me/api/portraits/men/32.jpg" },
    { title: "Super Helpful !!!!", body: "One incredible company to help you advance your profession is Rightbyte. I've always been motivated by its work culture. Your work preferences are respected and employee engagement is ensured at all levels.", name: "Neha", role: "Web Designer", img: "https://randomuser.me/api/portraits/women/44.jpg" },
    { title: "Great Work Culture !!!!", body: "Rightbyte is a great place with a flat hierarchy that provides employees ample opportunities to grow. Leaders are encouraging and always available for sessions.", name: "Ajay", role: "Software Engineer", img: "https://randomuser.me/api/portraits/men/45.jpg" },
    { title: "Learning Never Stops !!!!", body: "Mentorship, weekly knowledge shares and access to senior engineers make Rightbyte an amazing place for anyone who loves to keep growing.", name: "Priya", role: "QA Engineer", img: "https://randomuser.me/api/portraits/women/68.jpg" },
    { title: "Best Team Ever !!!!", body: "The team here truly feels like family. Everyone helps each other, and the leadership is always approachable and supportive.", name: "Rohan", role: "Full Stack Developer", img: "https://randomuser.me/api/portraits/men/76.jpg" },
  ];

  const track = document.getElementById('track');
  let index = 0;

  function render() {
    track.innerHTML = '';
    const visible = window.innerWidth > 900 ? 2 : 1;
    for (let i = 0; i < visible; i++) {
      const f = feedbacks[(index + i) % feedbacks.length];
      const el = document.createElement('div');
      el.className = 'test-card';
      el.innerHTML = `
        <h3>${f.title}</h3>
        <p>${f.body}</p>
        <div class="test-person">
          <img src="${f.img}" alt="${f.name}" />
          <div><strong>${f.name}</strong><span>${f.role}</span></div>
        </div>
      `;
      track.appendChild(el);
    }
  }

  document.getElementById('prev').onclick = () => { index = (index - 1 + feedbacks.length) % feedbacks.length; render(); };
  document.getElementById('next').onclick = () => { index = (index + 1) % feedbacks.length; render(); };
  window.addEventListener('resize', render);
  render();

  

document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('click', () => item.classList.toggle('open'));
  });

    const track = document.getElementById('fbTrack');
  const prev = document.getElementById('prevBtn');
  const next = document.getElementById('nextBtn');
  const cards = track.children;
  let idx = 0;
  function update(){
    const card = cards[0];
    const step = card.getBoundingClientRect().width + 30;
    const max = cards.length - 2;
    if(idx < 0) idx = 0;
    if(idx > max) idx = max;
    track.style.transform = `translateX(${-idx * step}px)`;
  }
  prev.addEventListener('click', ()=>{ idx--; update(); });
  next.addEventListener('click', ()=>{ idx++; update(); });
  window.addEventListener('resize', update);