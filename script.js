// --- Safe Storage Wrapper ---
const safeStorage = {
    data: {},
    getItem(key) {
        try { return window.localStorage.getItem(key) || this.data[key] || null; } 
        catch (e) { return this.data[key] || null; }
    },
    setItem(key, val) {
        try { window.localStorage.setItem(key, val); } 
        catch (e) { this.data[key] = val; }
    }
};

const safeSession = {
    data: {},
    getItem(key) {
        try { return window.sessionStorage.getItem(key) || this.data[key] || null; } 
        catch (e) { return this.data[key] || null; }
    },
    setItem(key, val) {
        try { window.sessionStorage.setItem(key, val); } 
        catch (e) { this.data[key] = val; }
    },
    removeItem(key) {
        try { window.sessionStorage.removeItem(key); } 
        catch (e) { delete this.data[key]; }
    }
};

// --- Dummy Data ---
const DUMMY_PROJECTS = [
    {
        id: 'p1',
        title: 'Quantum Computing AI',
        category: 'Technology',
        description: 'Next-gen AI using quantum algorithms to predict market trends and save you money.',
        goal: 200000,
        raised: 150000,
        fundedAmount: 150000,
        daysLeft: 12,
        dateAdded: '2024-03-01',
        popularity: 95,
        tags: ['money', 'ai', 'startup', 'quantum'],
        deadline: '2026-12-31',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
        creatorId: 'c1'
    },
    {
        id: 'p2',
        title: 'Smart Home Hub',
        category: 'Technology',
        description: 'Centralized IoT hub for complete home automation and energy management.',
        goal: 100000,
        raised: 85000,
        fundedAmount: 85000,
        daysLeft: 25,
        dateAdded: '2024-04-15',
        popularity: 80,
        tags: ['iot', 'automation', 'hardware'],
        deadline: '2026-10-15',
        image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&q=80',
        creatorId: 'c2'
    },
    {
        id: 'p3',
        title: 'Eco-Friendly Art Supplies',
        category: 'Creativity',
        description: 'Sustainable paints and canvases made from 100% recycled materials.',
        goal: 20000,
        raised: 12000,
        fundedAmount: 12000,
        daysLeft: 5,
        dateAdded: '2024-04-20',
        popularity: 60,
        tags: ['art', 'painting', 'green'],
        deadline: '2026-05-10',
        image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80',
        creatorId: 'c1'
    },
    {
        id: 'p4',
        title: 'Digital Creator Masterclass',
        category: 'Creativity',
        description: 'Learn how to monetize your creativity and make money as a digital artist.',
        goal: 50000,
        raised: 45000,
        fundedAmount: 45000,
        daysLeft: 30,
        dateAdded: '2024-03-10',
        popularity: 88,
        tags: ['money', 'education', 'design', 'video'],
        deadline: '2026-06-05',
        image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80',
        creatorId: 'c3'
    },
    {
        id: 'p5',
        title: 'Ocean Plastic Cleanship',
        category: 'Sustainability',
        description: 'Autonomous vessels designed to collect and recycle ocean microplastics.',
        goal: 500000,
        raised: 320000,
        fundedAmount: 320000,
        daysLeft: 45,
        dateAdded: '2024-01-15',
        popularity: 99,
        tags: ['ocean', 'environment', 'clean'],
        deadline: '2026-07-20',
        image: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=600&q=80',
        creatorId: 'c2'
    },
    {
        id: 'p6',
        title: 'Urban Vertical Farming',
        category: 'Sustainability',
        description: 'High-yield aquaponics systems for city rooftops to reduce food transport emissions.',
        goal: 150000,
        raised: 95000,
        fundedAmount: 95000,
        daysLeft: 18,
        dateAdded: '2024-02-28',
        popularity: 75,
        tags: ['food', 'farming', 'urban'],
        deadline: '2026-05-23',
        image: 'https://images.unsplash.com/photo-1530836369250-ef71a3f5e43d?auto=format&fit=crop&w=600&q=80',
        creatorId: 'c1'
    },
    {
        id: 'p7',
        title: 'AI Health Monitor',
        category: 'Health',
        description: 'Wearable device that predicts potential health issues before they become serious.',
        goal: 250000,
        raised: 210000,
        fundedAmount: 210000,
        daysLeft: 8,
        dateAdded: '2024-04-05',
        popularity: 92,
        tags: ['wearable', 'ai', 'wellness'],
        deadline: '2026-05-13',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
        creatorId: 'c3'
    },
    {
        id: 'p8',
        title: 'Mental Health App',
        category: 'Health',
        description: 'Affordable virtual therapy sessions aimed at saving money for patients in need.',
        goal: 80000,
        raised: 50000,
        fundedAmount: 50000,
        daysLeft: 22,
        dateAdded: '2024-04-10',
        popularity: 85,
        tags: ['money', 'mental health', 'app', 'therapy'],
        deadline: '2026-05-27',
        image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80',
        creatorId: 'c2'
    },
    {
        id: 'p9',
        title: 'Code for Kids Bootcamp',
        category: 'Education',
        description: 'Interactive coding camps for underprivileged children across the nation.',
        goal: 50000,
        raised: 28000,
        fundedAmount: 28000,
        daysLeft: 15,
        dateAdded: '2024-03-22',
        popularity: 70,
        tags: ['coding', 'kids', 'charity'],
        deadline: '2026-05-20',
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80',
        creatorId: 'c1'
    },
    {
        id: 'p10',
        title: 'VR History Lessons',
        category: 'Education',
        description: 'Virtual reality software bringing ancient history to life in classrooms.',
        goal: 100000,
        raised: 62000,
        fundedAmount: 62000,
        daysLeft: 40,
        dateAdded: '2024-02-10',
        popularity: 78,
        tags: ['vr', 'history', 'school'],
        deadline: '2026-06-14',
        image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=600&q=80',
        creatorId: 'c3'
    },
    {
        id: 'p11',
        title: 'FinTech Startup Accelerator',
        category: 'Technology',
        description: 'Funding the next generation of apps that help people manage their money.',
        goal: 750000,
        raised: 500000,
        fundedAmount: 500000,
        daysLeft: 60,
        dateAdded: '2024-01-05',
        popularity: 90,
        tags: ['money', 'fintech', 'startup'],
        deadline: '2026-07-04',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80',
        creatorId: 'c2'
    },
    {
        id: 'p12',
        title: 'Biodegradable Packaging',
        category: 'Sustainability',
        description: 'Replacing single-use plastics with strong, plant-based materials.',
        goal: 200000,
        raised: 110000,
        fundedAmount: 110000,
        daysLeft: 3,
        dateAdded: '2024-03-15',
        popularity: 82,
        tags: ['green', 'packaging', 'materials'],
        deadline: '2026-05-08',
        image: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=600&q=80',
        creatorId: 'c1'
    }
];

// --- Application Logic ---
const app = {
    currentUser: null,
    users: [],
    projects: [],
    investments: [],
    activeProjectForInvestment: null,

    init() {
        try {
            this.loadData();
            this.bindEvents();
            this.checkAuth();
        } catch (error) {
            console.error("Initialization error:", error);
        }
        
        setTimeout(() => {
            const loader = document.getElementById('loader');
            if(loader) loader.classList.add('hidden');
        }, 800);
    },

    loadData() {
        const storedUsers = safeStorage.getItem('gs_users');
        if (storedUsers) {
            this.users = JSON.parse(storedUsers);
        } else {
            this.users = [{
                id: 'u1', name: 'Demo Creator', email: 'creator@test.com', password: 'password', role: 'creator'
            }, {
                id: 'u2', name: 'Demo Backer', email: 'backer@test.com', password: 'password', role: 'backer'
            }];
            safeStorage.setItem('gs_users', JSON.stringify(this.users));
        }

        const storedProjects = safeStorage.getItem('gs_projects');
        if (storedProjects) {
            this.projects = JSON.parse(storedProjects);
            // Merge new dummy projects if they don't exist in local storage, OR update existing ones
            let updated = false;
            DUMMY_PROJECTS.forEach(dummy => {
                let existing = this.projects.find(p => p.id === dummy.id);
                if (!existing) {
                    this.projects.push(dummy);
                    updated = true;
                } else {
                    // Ensure existing projects get the new required properties (tags, popularity, etc.)
                    const oldRaised = existing.raised;
                    Object.assign(existing, dummy);
                    existing.raised = oldRaised !== undefined ? oldRaised : dummy.raised;
                    existing.fundedAmount = existing.raised; // Keep fundedAmount synced
                    updated = true;
                }
            });
            if (updated) safeStorage.setItem('gs_projects', JSON.stringify(this.projects));
        } else {
            this.projects = JSON.parse(JSON.stringify(DUMMY_PROJECTS));
            safeStorage.setItem('gs_projects', JSON.stringify(this.projects));
        }

        const storedInvestments = safeStorage.getItem('gs_investments');
        if (storedInvestments) {
            this.investments = JSON.parse(storedInvestments);
        }
    },

    saveData() {
        safeStorage.setItem('gs_users', JSON.stringify(this.users));
        safeStorage.setItem('gs_projects', JSON.stringify(this.projects));
        safeStorage.setItem('gs_investments', JSON.stringify(this.investments));
    },

    bindEvents() {
        // Auth
        const loginForm = document.getElementById('login-form');
        if(loginForm) loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        
        const signupForm = document.getElementById('signup-form');
        if(signupForm) signupForm.addEventListener('submit', (e) => this.handleSignup(e));
        
        const logoutBtn = document.getElementById('logout-btn');
        if(logoutBtn) logoutBtn.addEventListener('click', () => this.logout());

        // Nav
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigate(e.target.dataset.page);
            });
        });

        // Wizard
        document.querySelectorAll('.btn-next').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const nextStep = e.target.dataset.next;
                this.goToWizardStep(nextStep);
            });
        });
        document.querySelectorAll('.btn-prev').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const prevStep = e.target.dataset.prev;
                this.goToWizardStep(prevStep);
            });
        });
        const wizardForm = document.getElementById('campaign-wizard-form');
        if(wizardForm) wizardForm.addEventListener('submit', (e) => this.handleWizardSubmit(e));

        // Investment Modal
        const investBtn = document.getElementById('confirm-invest-btn');
        if(investBtn) investBtn.addEventListener('click', () => this.processInvestment());
        
        // Contact form dummy submit
        const contactForm = document.getElementById('contact-form');
        if(contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.showLoader();
                setTimeout(() => {
                    this.hideLoader();
                    alert('Thank you! Your message has been sent.');
                    e.target.reset();
                }, 1000);
            });
        }
    },

    showLoader() {
        document.getElementById('loader').classList.remove('hidden');
    },

    hideLoader() {
        document.getElementById('loader').classList.add('hidden');
    },

    checkAuth() {
        const sessionUser = safeSession.getItem('gs_current_user');
        if (sessionUser) {
            this.currentUser = JSON.parse(sessionUser);
            this.updateUIForUser();
            this.navigate('home');
        } else {
            this.navigate('auth');
        }
    },

    toggleAuth(type) {
        document.getElementById('login-section').style.display = type === 'login' ? 'block' : 'none';
        document.getElementById('signup-section').style.display = type === 'signup' ? 'block' : 'none';
    },

    handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const pass = document.getElementById('login-password').value;

        this.showLoader();
        setTimeout(() => {
            this.hideLoader();
            const user = this.users.find(u => u.email === email && u.password === pass);
            if (user) {
                this.currentUser = user;
                safeSession.setItem('gs_current_user', JSON.stringify(user));
                this.updateUIForUser();
                this.navigate('home');
            } else {
                alert('Invalid email or password');
            }
        }, 800);
    },

    handleSignup(e) {
        e.preventDefault();
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const pass = document.getElementById('signup-password').value;
        const conf = document.getElementById('signup-confirm').value;
        const role = document.querySelector('input[name="role"]:checked').value;

        if (pass !== conf) {
            alert('Passwords do not match!');
            return;
        }

        if (this.users.find(u => u.email === email)) {
            alert('Email already registered');
            return;
        }

        this.showLoader();
        setTimeout(() => {
            this.hideLoader();
            const newUser = { id: 'u' + Date.now(), name, email, password: pass, role };
            this.users.push(newUser);
            this.saveData();
            
            this.currentUser = newUser;
            safeSession.setItem('gs_current_user', JSON.stringify(newUser));
            this.updateUIForUser();
            this.navigate('home');
        }, 800);
    },

    logout() {
        this.currentUser = null;
        safeSession.removeItem('gs_current_user');
        const greeting = document.getElementById('user-greeting');
        if(greeting) greeting.style.display = 'none';
        
        const navDash = document.getElementById('nav-dashboard');
        if (navDash) navDash.style.display = 'none';
        
        const navCampaign = document.getElementById('nav-start-campaign');
        if (navCampaign) navCampaign.style.display = 'inline-block';
        
        document.getElementById('btn-login').style.display = 'inline-block';
        document.getElementById('btn-signup').style.display = 'inline-block';
        document.getElementById('btn-logout').style.display = 'none';
        
        this.navigate('home');
    },

    updateUIForUser() {
        if (!this.currentUser) return;
        
        const greeting = document.getElementById('user-greeting');
        if(greeting) {
            greeting.style.display = 'inline-block';
            greeting.innerText = `Hi, ${this.currentUser.name.split(' ')[0]}`;
            greeting.style.cursor = 'pointer';
            greeting.onclick = () => app.navigate('dashboard');
        }
        
        const navDash = document.getElementById('nav-dashboard');
        const navCampaign = document.getElementById('nav-start-campaign');
        
        if (this.currentUser.role === 'backer') {
            if (navDash) navDash.style.display = 'inline-block';
            if (navCampaign) navCampaign.style.display = 'none';
        } else if (this.currentUser.role === 'creator') {
            if (navDash) navDash.style.display = 'none';
            if (navCampaign) navCampaign.style.display = 'inline-block';
        } else {
            // Fallback
            if (navDash) navDash.style.display = 'inline-block';
            if (navCampaign) navCampaign.style.display = 'inline-block';
        }
        
        document.getElementById('btn-login').style.display = 'none';
        document.getElementById('btn-signup').style.display = 'none';
        document.getElementById('btn-logout').style.display = 'inline-block';
    },

    navigate(pageId) {
        document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === pageId) link.classList.add('active');
        });

        window.scrollTo(0, 0);
        
        const targetPage = document.getElementById(pageId + '-page');
        if(targetPage) targetPage.classList.add('active');

        // Page specific logic
        if (pageId === 'home') this.renderHome();
        if (pageId === 'gallery') this.renderGallery();
        if (pageId === 'dashboard') this.renderDashboard();
        if (pageId === 'campaign-wizard') this.initWizard();
    },

    // --- Wizards ---
    initWizard() {
        if (this.currentUser.role !== 'creator') {
            alert('Only creators can start campaigns.');
            this.navigate('dashboard');
            return;
        }
        document.getElementById('w-creator-name').value = this.currentUser.name;
        document.getElementById('w-creator-email').value = this.currentUser.email;
        this.goToWizardStep(1);
    },

    goToWizardStep(stepNum) {
        document.querySelectorAll('.wizard-step-content').forEach(el => el.style.display = 'none');
        document.getElementById(`step-${stepNum}`).style.display = 'block';

        // Update progress bar
        const progressPercentage = ((stepNum - 1) / 3) * 100;
        document.getElementById('wizard-progress-bar').style.width = `${progressPercentage}%`;

        // Update indicators
        document.querySelectorAll('.wizard-step').forEach(step => {
            const stepId = parseInt(step.dataset.step);
            const circle = step.querySelector('.step-circle');
            const label = step.querySelector('.step-label');
            
            if (stepId < stepNum) {
                circle.className = 'step-circle bg-success text-white border-radius-full mx-auto d-flex align-center justify-center mb-2';
                circle.innerHTML = '<i class="fas fa-check"></i>';
                circle.style.border = '2px solid var(--success)';
                label.className = 'step-label text-xs text-success';
            } else if (stepId == stepNum) {
                circle.className = 'step-circle bg-primary text-white border-radius-full mx-auto d-flex align-center justify-center mb-2';
                circle.innerHTML = stepId;
                circle.style.border = '2px solid var(--bg-main)';
                label.className = 'step-label text-xs';
            } else {
                circle.className = 'step-circle bg-alt text-muted border-radius-full mx-auto d-flex align-center justify-center mb-2';
                circle.innerHTML = stepId;
                circle.style.border = '2px solid var(--border)';
                label.className = 'step-label text-xs text-muted';
            }
        });
    },

    handleWizardSubmit(e) {
        e.preventDefault();
        
        const title = document.getElementById('w-title').value;
        const category = document.getElementById('w-category').value;
        const desc = document.getElementById('w-short-desc').value;
        const goal = parseFloat(document.getElementById('w-goal').value);
        const duration = parseInt(document.getElementById('w-duration').value);

        // Calculate deadline
        const deadlineDate = new Date();
        deadlineDate.setDate(deadlineDate.getDate() + duration);
        const deadline = deadlineDate.toISOString().split('T')[0];

        const colors = { 'Technology':'3B82F6', 'Creative':'EC4899', 'Sustainability':'14B8A6', 'Health':'EF4444', 'Education':'F59E0B' };
        const color = colors[category] || '6366F1';
        const image = `https://placehold.co/1200x675/${color}/ffffff?text=${encodeURIComponent(title)}`;

        this.showLoader();
        setTimeout(() => {
            this.hideLoader();
            const newProj = {
                id: 'p' + Date.now(),
                title, category, description: desc, goal,
                raised: 0, deadline, image,
                creatorId: this.currentUser.id
            };

            this.projects.push(newProj);
            this.saveData();
            
            e.target.reset();
            alert('🎉 Campaign Published Successfully! Your campaign is now live.');
            this.navigate('dashboard');
        }, 1500);
    },

    // --- Rendering ---
    getCategoryColor(cat) {
        const colors = {
            'Technology': 'var(--cat-tech)',
            'Creativity': 'var(--cat-creative)',
            'Sustainability': 'var(--cat-sustainability)',
            'Health': 'var(--cat-health)',
            'Education': 'var(--cat-education)'
        };
        return colors[cat] || 'var(--primary)';
    },

    createProjectCard(project, context = 'gallery') {
        const percent = Math.min(Math.round((project.raised / project.goal) * 100), 100);
        let creatorName = 'Creator';
        if(project.creatorId) {
            const creator = this.users.find(u => u.id === project.creatorId);
            if(creator) creatorName = creator.name;
        }

        const deadlineDate = new Date(project.deadline);
        const today = new Date();
        const diffTime = deadlineDate - today;
        const diffDays = Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
        const catColor = this.getCategoryColor(project.category);

        let actionHTML = '';
        if (context === 'gallery') {
            actionHTML = `<button class="btn btn-primary w-100 mt-4" onclick="app.openInvestModal('${project.id}')">Back This Project</button>`;
        } else if (context === 'creator') {
            actionHTML = `<button class="btn btn-outline w-100 mt-4" onclick="app.deleteProject('${project.id}')"><i class="fas fa-trash"></i> Delete Campaign</button>`;
        }

        return `
            <div class="project-card card fade-in-section">
                <div class="project-card-img-wrapper position-relative">
                    <img src="${project.image}" alt="${project.title}" class="project-card-img">
                    ${context === 'gallery' ? `<div class="image-hover-overlay d-flex align-center justify-center">
                        <i class="fas fa-search-plus text-3xl text-white"></i>
                    </div>` : ''}
                    <span class="badge position-absolute" style="bottom: 10px; left: 10px; background: ${catColor}; color: white; z-index: 2;">${project.category}</span>
                    <button class="heart-btn" style="z-index: 2;"><i class="far fa-heart"></i></button>
                </div>
                <div class="project-card-body">
                    <div class="d-flex align-center gap-2 mb-2">
                        <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=50&q=80" style="width: 24px; height: 24px; border-radius: 50%; object-fit: cover;">
                        <span class="text-xs text-muted">${creatorName}</span>
                    </div>
                    <h3 class="mb-2 text-lg">${project.title}</h3>
                    <p class="text-sm text-muted mb-3" style="min-height: 40px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${project.description}</p>
                    
                    <div class="mt-auto">
                        <span class="text-primary-light text-xs font-weight-bold">${percent}%</span> <span class="text-xs text-muted">funded</span>
                        <div class="progress-bar-container">
                            <div class="progress-bar-fill" style="width: ${percent}%;"></div>
                        </div>
                        <div class="d-flex justify-between text-xs font-weight-bold">
                            <span>$${project.raised.toLocaleString()} <span class="text-muted font-weight-normal">raised</span></span>
                            <span>${diffDays} <span class="text-muted font-weight-normal">days left</span></span>
                        </div>
                    </div>
                    ${actionHTML}
                </div>
            </div>
        `;
    },

    renderHome() {
        const featured = this.projects.slice(0, 4);
        const container = document.getElementById('featured-projects');
        if(container) container.innerHTML = featured.map(p => this.createProjectCard(p, 'gallery')).join('');
    },

    renderGallery() {
        try {
            const searchInput = document.getElementById('search-projects');
            const catEl = document.getElementById('filter-category');
            const sortEl = document.getElementById('sort-projects');
            
            const search = searchInput ? searchInput.value.toLowerCase().trim() : '';
            const categoryFilter = catEl ? catEl.value : 'All';
            const sortFilter = sortEl ? sortEl.value : 'newest';

            let filtered = this.projects.filter(p => {
                if (!p) return false;
                const titleMatch = p.title ? p.title.toLowerCase().includes(search) : false;
                const descMatch = p.description ? p.description.toLowerCase().includes(search) : false;
                const tagsMatch = Array.isArray(p.tags) ? p.tags.some(tag => typeof tag === 'string' && tag.toLowerCase().includes(search)) : false;
                
                const matchesSearch = search === '' || titleMatch || descMatch || tagsMatch;
                const matchesCat = categoryFilter === 'All' || p.category === categoryFilter;
                
                return matchesSearch && matchesCat;
            });

            filtered.sort((a, b) => {
                const getVal = (obj, prop, def) => (obj && obj[prop] !== undefined && obj[prop] !== null) ? obj[prop] : def;
                
                switch (sortFilter) {
                    case 'popular':
                        return getVal(b, 'popularity', 0) - getVal(a, 'popularity', 0);
                    case 'newest':
                        return new Date(getVal(b, 'dateAdded', 0)) - new Date(getVal(a, 'dateAdded', 0));
                    case 'funded':
                        const bFunded = getVal(b, 'fundedAmount', getVal(b, 'raised', 0));
                        const aFunded = getVal(a, 'fundedAmount', getVal(a, 'raised', 0));
                        return bFunded - aFunded;
                    case 'ending':
                        return getVal(a, 'daysLeft', 999) - getVal(b, 'daysLeft', 999);
                    default:
                        return 0;
                }
            });

            const container = document.getElementById('gallery-grid');
            if(!container) return;
            
            if (filtered.length === 0) {
                container.innerHTML = '<p class="text-center w-100 mt-5 text-muted text-xl font-weight-bold" style="grid-column: 1 / -1; padding: 40px;">No projects found.</p>';
            } else {
                container.innerHTML = filtered.map(p => {
                    try {
                        return this.createProjectCard(p, 'gallery');
                    } catch (cardErr) {
                        console.error('Error creating card for project', p, cardErr);
                        return '';
                    }
                }).join('');
            }
        } catch (error) {
            console.error('renderGallery crashed:', error);
            const container = document.getElementById('gallery-grid');
            if(container) {
                container.innerHTML = '<p class="text-danger text-center w-100 mt-5">An error occurred while loading projects.</p>';
            }
        }
    },

    renderDashboard() {
        const isCreator = this.currentUser ? this.currentUser.role === 'creator' : false;
        const userToRender = this.currentUser || { name: 'Arjun Mehta', role: 'backer' };
        
        const userNameEl = document.getElementById('dash-user-name');
        if (userNameEl) userNameEl.innerText = userToRender.name;
        
        const welcomeNameEl = document.getElementById('dash-welcome-name');
        if (welcomeNameEl) welcomeNameEl.innerText = userToRender.name.split(' ')[0];
        
        const roleBadge = document.getElementById('dash-user-role');
        if (roleBadge) {
            roleBadge.innerText = isCreator ? 'Creator' : 'Backer';
        }
        
        const projLabel = document.getElementById('dash-projects-label');
        if (projLabel) projLabel.innerText = isCreator ? 'My Campaigns' : 'My Backing';
        
        const tableTitle = document.getElementById('table-title');
        if (tableTitle) tableTitle.innerText = isCreator ? 'My Active Campaigns' : 'My Backing';
        
        const thAmount = document.getElementById('th-amount');
        if (thAmount) thAmount.innerText = isCreator ? 'Raised' : 'Pledged';
        
        const btnDashAction = document.getElementById('btn-dash-action');
        if (btnDashAction) {
            btnDashAction.innerText = isCreator ? 'Start Campaign' : 'Find Projects';
            btnDashAction.onclick = () => this.navigate(isCreator ? 'campaign-wizard' : 'gallery');
        }

        const tableBody = document.getElementById('dashboard-table-body');
        if (!tableBody) return;
        tableBody.innerHTML = '';
        
        // LOGGED OUT MOCKUP PREVIEW
        if (!this.currentUser) {
            document.getElementById('kpi-1-label').innerText = 'Total Investment';
            document.getElementById('kpi-1-val').innerText = '$3,250.00';
            document.getElementById('kpi-1-sub').innerText = 'Across 12 campaigns';
            
            document.getElementById('kpi-2-label').innerText = 'Active Campaigns';
            document.getElementById('kpi-2-val').innerText = '6';
            document.getElementById('kpi-2-sub').innerText = 'Currently backing';
            
            document.getElementById('kpi-3-label').innerText = 'Successful Campaigns';
            document.getElementById('kpi-3-val').innerText = '4';
            document.getElementById('kpi-3-sub').innerText = 'Projects made possible';

            document.getElementById('dash-motivational').innerText = 'Your support today can shape a better tomorrow.';

            tableBody.innerHTML = `
                <tr class="border-bottom" style="border-color: var(--border);">
                    <td class="p-3">
                        <div class="d-flex align-center gap-3">
                            <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=100&q=80" style="width: 48px; height: 32px; border-radius: 4px; object-fit: cover;">
                            <div><h4 class="text-sm m-0">EduBridge</h4><p class="text-xs text-muted m-0">by Arjun Mehta</p></div>
                        </div>
                    </td>
                    <td class="p-3"><span class="badge" style="border: 1px solid var(--cat-education); color: var(--cat-education); background: transparent;">Education</span></td>
                    <td class="p-3 font-weight-bold">$500</td>
                    <td class="p-3"><span class="badge bg-input text-primary-light" style="border: 1px solid var(--primary-light);">Active</span></td>
                    <td class="p-3"><span class="text-xs">12 days left</span></td>
                    <td class="p-3 text-right"><a href="#" class="text-muted hover-text-primary" onclick="app.navigate('gallery')"><i class="fas fa-chevron-right"></i></a></td>
                </tr>
                <tr class="border-bottom" style="border-color: var(--border);">
                    <td class="p-3">
                        <div class="d-flex align-center gap-3">
                            <img src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=100&q=80" style="width: 48px; height: 32px; border-radius: 4px; object-fit: cover;">
                            <div><h4 class="text-sm m-0">GreenLoop</h4><p class="text-xs text-muted m-0">by Neha Sharma</p></div>
                        </div>
                    </td>
                    <td class="p-3"><span class="badge" style="border: 1px solid var(--cat-sustainability); color: var(--cat-sustainability); background: transparent;">Sustainability</span></td>
                    <td class="p-3 font-weight-bold">$750</td>
                    <td class="p-3"><span class="badge bg-input text-primary-light" style="border: 1px solid var(--primary-light);">Active</span></td>
                    <td class="p-3"><span class="text-xs">18 days left</span></td>
                    <td class="p-3 text-right"><a href="#" class="text-muted hover-text-primary" onclick="app.navigate('gallery')"><i class="fas fa-chevron-right"></i></a></td>
                </tr>
                <tr class="border-bottom" style="border-color: var(--border);">
                    <td class="p-3">
                        <div class="d-flex align-center gap-3">
                            <img src="https://images.unsplash.com/photo-1516280440502-86927a372eb0?auto=format&fit=crop&w=100&q=80" style="width: 48px; height: 32px; border-radius: 4px; object-fit: cover;">
                            <div><h4 class="text-sm m-0">Soundify</h4><p class="text-xs text-muted m-0">by Rohan Das</p></div>
                        </div>
                    </td>
                    <td class="p-3"><span class="badge" style="border: 1px solid var(--cat-creative); color: var(--cat-creative); background: transparent;">Creative</span></td>
                    <td class="p-3 font-weight-bold">$600</td>
                    <td class="p-3"><span class="badge bg-success text-white"><i class="fas fa-check"></i> Successful</span></td>
                    <td class="p-3"><span class="text-xs text-muted">Funded on<br>Apr 12, 2024</span></td>
                    <td class="p-3 text-right"><a href="#" class="text-muted hover-text-primary" onclick="app.navigate('gallery')"><i class="fas fa-chevron-right"></i></a></td>
                </tr>
                <tr class="border-bottom" style="border-color: var(--border);">
                    <td class="p-3">
                        <div class="d-flex align-center gap-3">
                            <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=100&q=80" style="width: 48px; height: 32px; border-radius: 4px; object-fit: cover;">
                            <div><h4 class="text-sm m-0">Mindful Me</h4><p class="text-xs text-muted m-0">by Priya Nair</p></div>
                        </div>
                    </td>
                    <td class="p-3"><span class="badge" style="border: 1px solid var(--cat-health); color: var(--cat-health); background: transparent;">Health</span></td>
                    <td class="p-3 font-weight-bold">$400</td>
                    <td class="p-3"><span class="badge bg-success text-white"><i class="fas fa-check"></i> Successful</span></td>
                    <td class="p-3"><span class="text-xs text-muted">Funded on<br>Mar 28, 2024</span></td>
                    <td class="p-3 text-right"><a href="#" class="text-muted hover-text-primary" onclick="app.navigate('gallery')"><i class="fas fa-chevron-right"></i></a></td>
                </tr>
            `;
            return;
        }

        if (isCreator) {
            const myProjects = this.projects.filter(p => p.creatorId === this.currentUser.id);
            const totalRaised = myProjects.reduce((sum, p) => sum + p.raised, 0);
            const successful = myProjects.filter(p => p.raised >= p.goal).length;

            document.getElementById('kpi-1-label').innerText = 'Total Raised';
            document.getElementById('kpi-1-val').innerText = `$${totalRaised.toLocaleString()}`;
            document.getElementById('kpi-2-label').innerText = 'Active Campaigns';
            document.getElementById('kpi-2-val').innerText = myProjects.length;
            document.getElementById('kpi-3-label').innerText = 'Successful';
            document.getElementById('kpi-3-val').innerText = successful;
            
            document.getElementById('dash-motivational').innerText = '"Turn your bold ideas into reality."';

            if (myProjects.length === 0) {
                tableBody.innerHTML = '<tr><td colspan="5" class="text-center p-4 text-muted">No campaigns created yet.</td></tr>';
            } else {
                tableBody.innerHTML = myProjects.map(p => {
                    const percent = Math.min(Math.round((p.raised / p.goal) * 100), 100);
                    return `
                    <tr class="border-bottom" style="border-color: var(--border);">
                        <td class="p-3 d-flex align-center gap-3">
                            <img src="${p.image}" style="width: 40px; height: 40px; border-radius: 4px; object-fit: cover;">
                            <span class="font-weight-bold">${p.title}</span>
                        </td>
                        <td class="p-3"><span class="badge" style="background: ${this.getCategoryColor(p.category)}; color: white; padding: 2px 8px; border-radius: 12px; font-size: 0.7rem;">${p.category}</span></td>
                        <td class="p-3">$${p.raised.toLocaleString()} <span class="text-xs text-muted">(${percent}%)</span></td>
                        <td class="p-3"><span class="badge ${p.raised >= p.goal ? 'text-success' : 'text-primary'}">${p.raised >= p.goal ? 'Funded' : 'Active'}</span></td>
                        <td class="p-3"><button class="btn btn-sm btn-outline text-xs p-1" onclick="app.deleteProject('${p.id}')">Manage</button></td>
                    </tr>`;
                }).join('');
            }
        } else {
            const myInvestments = this.investments.filter(i => i.userId === this.currentUser.id);
            const totalInvested = myInvestments.reduce((sum, i) => sum + i.amount, 0);
            const uniqueCampaigns = new Set(myInvestments.map(i => i.projectId)).size;
            
            let successfulCount = 0;
            myInvestments.forEach(inv => {
                const proj = this.projects.find(p => p.id === inv.projectId);
                if (proj && proj.raised >= proj.goal) successfulCount++;
            });

            document.getElementById('kpi-1-label').innerText = 'Total Investment';
            document.getElementById('kpi-1-val').innerText = `$${totalInvested.toLocaleString()}`;
            document.getElementById('kpi-2-label').innerText = 'Projects Backed';
            document.getElementById('kpi-2-val').innerText = uniqueCampaigns;
            document.getElementById('kpi-3-label').innerText = 'Successful Projects';
            document.getElementById('kpi-3-val').innerText = successfulCount;

            document.getElementById('dash-motivational').innerText = '"Your support today can shape a better tomorrow."';

            if (myInvestments.length === 0) {
                tableBody.innerHTML = '<tr><td colspan="6" class="text-center p-4 text-muted">No investments yet. Start backing!</td></tr>';
            } else {
                tableBody.innerHTML = myInvestments.map(inv => {
                    const p = this.projects.find(proj => proj.id === inv.projectId);
                    if(!p) return '';
                    const isSuccessful = p.raised >= p.goal;
                    
                    const deadlineDate = new Date(p.deadline);
                    const diffTime = deadlineDate - new Date();
                    const diffDays = Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
                    const endingInHTML = isSuccessful ? `<span class="text-xs text-muted">Funded on<br>${deadlineDate.toLocaleDateString()}</span>` : `<span class="text-xs">${diffDays} days left</span>`;
                    
                    return `
                    <tr class="border-bottom" style="border-color: var(--border);">
                        <td class="p-3">
                            <div class="d-flex align-center gap-3">
                                <img src="${p.image}" style="width: 48px; height: 32px; border-radius: 4px; object-fit: cover;">
                                <div>
                                    <h4 class="text-sm m-0">${p.title}</h4>
                                    <p class="text-xs text-muted m-0">by Creator</p>
                                </div>
                            </div>
                        </td>
                        <td class="p-3"><span class="badge" style="border: 1px solid ${this.getCategoryColor(p.category)}; color: ${this.getCategoryColor(p.category)}; background: transparent;">${p.category}</span></td>
                        <td class="p-3 font-weight-bold">$${inv.amount.toLocaleString()}</td>
                        <td class="p-3"><span class="badge ${isSuccessful ? 'bg-success' : 'bg-input text-primary-light'}" style="${isSuccessful ? '' : 'border: 1px solid var(--primary-light);'}">${isSuccessful ? '<i class="fas fa-check"></i> Successful' : 'Active'}</span></td>
                        <td class="p-3">${endingInHTML}</td>
                        <td class="p-3 text-right"><a href="#" class="text-muted hover-text-primary" onclick="app.navigate('gallery')"><i class="fas fa-chevron-right"></i></a></td>
                    </tr>`;
                }).join('');
            }
        }
    },

    deleteProject(projectId) {
        if(confirm('Are you sure you want to delete this campaign?')) {
            this.projects = this.projects.filter(p => p.id !== projectId);
            this.saveData();
            this.renderDashboard();
        }
    },

    openInvestModal(projectId) {
        if(!this.currentUser) {
            alert('Please login to back this project.');
            this.navigate('auth');
            return;
        }
        if(this.currentUser.role !== 'backer') {
            alert('Only Backers can invest in projects.');
            return;
        }

        this.activeProjectForInvestment = projectId;
        const project = this.projects.find(p => p.id === projectId);
        document.getElementById('modal-project-title').innerText = `Back: ${project.title}`;
        document.getElementById('invest-amount').value = 100;
        document.getElementById('invest-modal').classList.add('active');
    },

    closeModal() {
        document.getElementById('invest-modal').classList.remove('active');
        this.activeProjectForInvestment = null;
    },

    processInvestment() {
        const amount = parseFloat(document.getElementById('invest-amount').value);
        if (isNaN(amount) || amount <= 0) {
            alert('Please enter a valid amount.');
            return;
        }

        this.closeModal();
        this.showLoader();

        setTimeout(() => {
            this.hideLoader();
            
            const project = this.projects.find(p => p.id === this.activeProjectForInvestment);
            project.raised += amount;

            const investment = {
                id: 'i' + Date.now(),
                userId: this.currentUser.id,
                projectId: project.id,
                amount: amount,
                date: new Date().toISOString().split('T')[0]
            };
            this.investments.push(investment);
            
            this.saveData();
            alert(`🎉 Success! You've pledged $${amount} to ${project.title}.`);
            
            const currentRoute = document.querySelector('.page.active').id;
            if (currentRoute === 'gallery-page') this.renderGallery();
            if (currentRoute === 'home-page') this.renderHome();
        }, 1200);
    }
};

// --- UI Enhancements ---
function initUIEnhancements() {
    // 1 & 5. Intersection Observer for Fade-in and Success Bar
    const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                
                const bars = entry.target.querySelectorAll('.success-rate-bar');
                bars.forEach(bar => bar.classList.add('animate'));
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initial query + handle dynamic content by calling this later if needed
    const observeSections = () => {
        document.querySelectorAll('.fade-in-section:not(.is-visible)').forEach(section => {
            observer.observe(section);
        });
    };
    observeSections();

    // Re-observe when navigating
    const originalNavigate = app.navigate;
    app.navigate = function(pageId) {
        originalNavigate.call(this, pageId);
        setTimeout(observeSections, 100);
    };

    // 3. Image Modal
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('image-modal-content');
    const modalClose = document.getElementById('image-modal-close');

    document.body.addEventListener('click', (e) => {
        if (e.target.classList.contains('project-card-img') && e.target.closest('#gallery-page')) {
            if(modalImg) modalImg.src = e.target.src;
            if(modal) modal.classList.add('active');
        }
    });

    const closeImageModal = () => {
        if(modal) modal.classList.remove('active');
        setTimeout(() => { if(modalImg) modalImg.src = ''; }, 300);
    };

    if(modalClose) modalClose.addEventListener('click', closeImageModal);
    if(modal) modal.addEventListener('click', (e) => {
        if (e.target === modal) closeImageModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            closeImageModal();
        }
    });

    // 4. Parallax Tilt Effect
    document.body.addEventListener('mousemove', (e) => {
        const card = e.target.closest('.project-card');
        if (!card) return;
        
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;
        
        card.style.transform = `scale(1.03) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    document.body.addEventListener('mouseout', (e) => {
        const card = e.target.closest('.project-card');
        if (!card) return;
        card.style.transform = '';
    });
}

document.addEventListener('DOMContentLoaded', () => {
    app.init();
    initUIEnhancements();
});
