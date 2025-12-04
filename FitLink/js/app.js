// FitLink健身社区小程序主应用文件

class FitLinkApp {
    constructor() {
        this.currentUser = null;
        this.currentPage = 'home';
        this.posts = [];
        this.filteredPosts = [];
        this.selectedTags = [];
        this.isLoading = false;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.checkLoginStatus();
        this.loadPosts();
    }
    
    // 事件绑定
    bindEvents() {
        // 底部导航
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = item.dataset.page;
                this.switchPage(page);
            });
        });
        
        // 发布按钮
        const publishBtn = document.querySelector('.publish-btn');
        if (publishBtn) {
            publishBtn.addEventListener('click', () => {
                this.showPublishModal();
            });
        }
        
        // 模态框关闭
        document.querySelectorAll('.modal-close, .modal').forEach(element => {
            element.addEventListener('click', (e) => {
                if (e.target === element || e.target.classList.contains('modal-close')) {
                    this.closeModals();
                }
            });
        });
        
        // 阻止模态框内容点击事件冒泡
        document.querySelectorAll('.modal-dialog').forEach(dialog => {
            dialog.addEventListener('click', (e) => {
                e.stopPropagation();
            });
        });
        
        // 标签筛选
        document.querySelectorAll('.filter-tag').forEach(tag => {
            tag.addEventListener('click', () => {
                this.toggleFilterTag(tag.dataset.tag);
            });
        });
        
        // 发布表单
        const publishForm = document.getElementById('publishForm');
        if (publishForm) {
            publishForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.publishPost();
            });
        }
        
        // 图片上传
        const imageUpload = document.getElementById('imageUpload');
        if (imageUpload) {
            imageUpload.addEventListener('change', (e) => {
                this.handleImageUpload(e.target.files);
            });
        }
        
        // 拖拽上传
        const uploadArea = document.getElementById('imageUploadArea');
        if (uploadArea) {
            uploadArea.addEventListener('dragover', (e) => {
                e.preventDefault();
                uploadArea.classList.add('dragover');
            });
            
            uploadArea.addEventListener('dragleave', () => {
                uploadArea.classList.remove('dragover');
            });
            
            uploadArea.addEventListener('drop', (e) => {
                e.preventDefault();
                uploadArea.classList.remove('dragover');
                this.handleImageUpload(e.dataTransfer.files);
            });
            
            uploadArea.addEventListener('click', () => {
                imageUpload.click();
            });
        }
        
        // 评论输入
        const commentForm = document.getElementById('commentForm');
        if (commentForm) {
            commentForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.submitComment();
            });
        }
        
        // 滚动加载更多
        window.addEventListener('scroll', () => {
            if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
                this.loadMorePosts();
            }
        });
    }
    
    // 检查登录状态
    checkLoginStatus() {
        const user = DataManager.getCurrentUser();
        if (user) {
            this.currentUser = user;
            this.updateUI();
        } else {
            this.showLoginPage();
        }
    }
    
    // 显示登录页面
    showLoginPage() {
        window.location.href = 'login.html';
    }
    
    // 切换页面
    switchPage(page) {
        this.currentPage = page;
        
        // 更新导航状态
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-page="${page}"]`).classList.add('active');
        
        // 更新页面内容
        this.updatePageContent();
    }
    
    // 更新页面内容
    updatePageContent() {
        const contentArea = document.getElementById('contentArea');
        if (!contentArea) return;
        
        switch (this.currentPage) {
            case 'home':
                this.renderHomePage();
                break;
            case 'discover':
                this.renderDiscoverPage();
                break;
            case 'profile':
                this.renderProfilePage();
                break;
            default:
                this.renderHomePage();
        }
    }
    
    // 渲染首页
    renderHomePage() {
        const contentArea = document.getElementById('contentArea');
        contentArea.innerHTML = `
            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <div class="filter-section mb-3">
                            <div class="filter-tags">
                                ${DataManager.getAllTags().map(tag => `
                                    <button class="filter-tag ${this.selectedTags.includes(tag) ? 'active' : ''}" 
                                            data-tag="${tag}">
                                        #${tag}
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                        <div id="postsContainer">
                            ${this.renderPosts()}
                        </div>
                        <div id="loadingIndicator" class="loading" style="display: none;">
                            <div class="loading-spinner"></div>
                            <p>加载中...</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        this.bindPostEvents();
    }
    
    // 渲染发现页面
    renderDiscoverPage() {
        const contentArea = document.getElementById('contentArea');
        contentArea.innerHTML = `
            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <h2 class="mb-4">发现</h2>
                        <div class="row">
                            ${DataManager.getAllTags().map(tag => `
                                <div class="col-6 col-md-4 col-lg-3 mb-3">
                                    <div class="card tag-card" data-tag="${tag}">
                                        <div class="card-body text-center">
                                            <i class="fas fa-tag fa-2x mb-2" style="color: var(--primary-color)"></i>
                                            <h5>#${tag}</h5>
                                            <p class="text-muted">${DataManager.getPostsByTag(tag).length} 条动态</p>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // 绑定标签卡片点击事件
        document.querySelectorAll('.tag-card').forEach(card => {
            card.addEventListener('click', () => {
                const tag = card.dataset.tag;
                this.selectedTags = [tag];
                this.switchPage('home');
            });
        });
    }
    
    // 渲染个人资料页面
    renderProfilePage() {
        if (!this.currentUser) return;
        
        const userStats = DataManager.getUserStats(this.currentUser.id);
        const contentArea = document.getElementById('contentArea');
        contentArea.innerHTML = `
            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <div class="card mb-4">
                            <div class="card-body text-center">
                                <img src="${this.currentUser.avatar}" 
                                     alt="${this.currentUser.nickname}" 
                                     class="user-avatar mb-3" 
                                     style="width: 100px; height: 100px;">
                                <h3>${this.currentUser.nickname}</h3>
                                <p class="text-muted">@${this.currentUser.username}</p>
                                <div class="row mt-4">
                                    <div class="col-4">
                                        <h4>${userStats.posts}</h4>
                                        <p class="text-muted mb-0">动态</p>
                                    </div>
                                    <div class="col-4">
                                        <h4>${userStats.likes}</h4>
                                        <p class="text-muted mb-0">获赞</p>
                                    </div>
                                    <div class="col-4">
                                        <h4>${userStats.comments}</h4>
                                        <p class="text-muted mb-0">评论</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="card">
                            <div class="card-header">
                                <h5 class="mb-0">我的动态</h5>
                            </div>
                            <div class="card-body">
                                <div id="userPostsContainer">
                                    ${this.renderUserPosts()}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    // 渲染用户动态
    renderUserPosts() {
        const userPosts = DataManager.getUserPosts(this.currentUser.id);
        if (userPosts.length === 0) {
            return `
                <div class="empty-state">
                    <div class="empty-icon">
                        <i class="fas fa-camera"></i>
                    </div>
                    <h5 class="empty-title">还没有发布动态</h5>
                    <p class="empty-description">点击右下角的发布按钮，分享你的健身时刻吧！</p>
                </div>
            `;
        }
        
        return userPosts.map(post => this.renderPostCard(post)).join('');
    }
    
    // 加载动态数据
    loadPosts() {
        this.isLoading = true;
        this.showLoading();
        
        setTimeout(() => {
            this.posts = DataManager.getAllPosts();
            this.filterPosts();
            this.isLoading = false;
            this.hideLoading();
        }, 500);
    }
    
    // 筛选动态
    filterPosts() {
        if (this.selectedTags.length === 0) {
            this.filteredPosts = [...this.posts];
        } else {
            this.filteredPosts = this.posts.filter(post => 
                post.tags.some(tag => this.selectedTags.includes(tag))
            );
        }
    }
    
    // 渲染动态列表
    renderPosts() {
        if (this.filteredPosts.length === 0) {
            return `
                <div class="empty-state">
                    <div class="empty-icon">
                        <i class="fas fa-heart"></i>
                    </div>
                    <h5 class="empty-title">暂无动态</h5>
                    <p class="empty-description">还没有人发布动态，快来成为第一个吧！</p>
                </div>
            `;
        }
        
        return this.filteredPosts.map(post => this.renderPostCard(post)).join('');
    }
    
    // 渲染单条动态卡片
    renderPostCard(post) {
        const user = DataManager.getUserById(post.userId);
        const isLiked = this.currentUser && post.likes.includes(this.currentUser.id);
        const comments = DataManager.getCommentsByPostId(post.id);
        
        return `
            <div class="post-card" data-post-id="${post.id}">
                <div class="post-header">
                    <img src="${user.avatar}" alt="${user.nickname}" class="user-avatar">
                    <div class="user-info">
                        <div class="user-name">${user.nickname}</div>
                        <div class="post-time">${this.formatTime(post.createdAt)}</div>
                    </div>
                </div>
                <div class="post-content">
                    <div class="post-text">${post.content}</div>
                    ${post.image ? `<img src="${post.image}" alt="动态图片" class="post-image">` : ''}
                    <div class="post-tags">
                        ${post.tags.map(tag => `<span class="tag">#${tag}</span>`).join('')}
                    </div>
                </div>
                <div class="post-actions">
                    <button class="action-btn like-btn ${isLiked ? 'liked' : ''}" data-post-id="${post.id}">
                        <i class="fas fa-heart"></i>
                        <span>${post.likes.length}</span>
                    </button>
                    <button class="action-btn comment-btn" data-post-id="${post.id}">
                        <i class="fas fa-comment"></i>
                        <span>${comments.length}</span>
                    </button>
                    <button class="action-btn share-btn" data-post-id="${post.id}">
                        <i class="fas fa-share"></i>
                        <span>分享</span>
                    </button>
                </div>
            </div>
        `;
    }
    
    // 绑定动态事件
    bindPostEvents() {
        // 点赞
        document.querySelectorAll('.like-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const postId = btn.dataset.postId;
                this.toggleLike(postId);
            });
        });
        
        // 评论
        document.querySelectorAll('.comment-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const postId = btn.dataset.postId;
                this.showCommentModal(postId);
            });
        });
        
        // 分享
        document.querySelectorAll('.share-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const postId = btn.dataset.postId;
                this.sharePost(postId);
            });
        });
    }
    
    // 切换点赞状态
    toggleLike(postId) {
        if (!this.currentUser) {
            this.showToast('请先登录', 'warning');
            return;
        }
        
        const post = DataManager.getPostById(postId);
        if (!post) return;
        
        const isLiked = post.likes.includes(this.currentUser.id);
        
        if (isLiked) {
            DataManager.unlikePost(postId, this.currentUser.id);
        } else {
            DataManager.likePost(postId, this.currentUser.id);
        }
        
        this.updatePostLikeUI(postId);
        this.showToast(isLiked ? '取消点赞' : '点赞成功', 'success');
    }
    
    // 更新点赞UI
    updatePostLikeUI(postId) {
        const post = DataManager.getPostById(postId);
        const likeBtn = document.querySelector(`[data-post-id="${postId}"].like-btn`);
        
        if (likeBtn && post) {
            const isLiked = post.likes.includes(this.currentUser.id);
            likeBtn.classList.toggle('liked', isLiked);
            likeBtn.querySelector('span').textContent = post.likes.length;
        }
    }
    
    // 显示评论模态框
    showCommentModal(postId) {
        const post = DataManager.getPostById(postId);
        if (!post) return;
        
        const user = DataManager.getUserById(post.userId);
        const comments = DataManager.getCommentsByPostId(postId);
        
        const modal = document.getElementById('commentModal');
        const modalBody = modal.querySelector('.modal-body');
        
        modalBody.innerHTML = `
            <div class="post-preview mb-3">
                <div class="d-flex align-items-center mb-2">
                    <img src="${user.avatar}" alt="${user.nickname}" class="user-avatar" style="width: 32px; height: 32px;">
                    <div class="ms-2">
                        <div class="fw-bold">${user.nickname}</div>
                        <small class="text-muted">${this.formatTime(post.createdAt)}</small>
                    </div>
                </div>
                <p>${post.content}</p>
            </div>
            <div class="comments-section">
                ${comments.map(comment => {
                    const commentUser = DataManager.getUserById(comment.userId);
                    return `
                        <div class="comment-item">
                            <img src="${commentUser.avatar}" alt="${commentUser.nickname}" class="comment-avatar">
                            <div class="comment-content">
                                <div class="comment-header">
                                    <span class="comment-user">${commentUser.nickname}</span>
                                    <span class="comment-time">${this.formatTime(comment.createdAt)}</span>
                                </div>
                                <div class="comment-text">${comment.content}</div>
                            </div>
                        </div>
                    `;
                }).join('')}
                ${comments.length === 0 ? `
                    <div class="empty-state">
                        <div class="empty-icon">
                            <i class="fas fa-comment"></i>
                        </div>
                        <p class="empty-description">还没有评论，快来抢沙发吧！</p>
                    </div>
                ` : ''}
            </div>
            <form id="commentForm" class="comment-input-area">
                <input type="hidden" id="commentPostId" value="${postId}">
                <input type="text" id="commentInput" class="comment-input" placeholder="写下你的评论..." required>
                <button type="submit" class="btn btn-primary">发送</button>
            </form>
        `;
        
        // 重新绑定评论表单事件
        const commentForm = document.getElementById('commentForm');
        if (commentForm) {
            commentForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.submitComment();
            });
        }
        
        modal.classList.add('show');
    }
    
    // 提交评论
    submitComment() {
        if (!this.currentUser) {
            this.showToast('请先登录', 'warning');
            return;
        }
        
        const postId = document.getElementById('commentPostId').value;
        const commentInput = document.getElementById('commentInput');
        const content = commentInput.value.trim();
        
        if (!content) {
            this.showToast('请输入评论内容', 'warning');
            return;
        }
        
        const comment = DataManager.addComment(postId, this.currentUser.id, content);
        
        if (comment) {
            commentInput.value = '';
            this.showToast('评论成功', 'success');
            this.updatePostCommentUI(postId);
            
            // 重新显示评论模态框
            setTimeout(() => {
                this.showCommentModal(postId);
            }, 100);
        }
    }
    
    // 更新评论UI
    updatePostCommentUI(postId) {
        const comments = DataManager.getCommentsByPostId(postId);
        const commentBtn = document.querySelector(`[data-post-id="${postId}"].comment-btn`);
        
        if (commentBtn) {
            commentBtn.querySelector('span').textContent = comments.length;
        }
    }
    
    // 分享动态
    sharePost(postId) {
        const post = DataManager.getPostById(postId);
        if (!post) return;
        
        // 模拟分享功能
        const shareText = `来自FitLink的健身动态：${post.content.substring(0, 50)}...`;
        
        if (navigator.share) {
            navigator.share({
                title: 'FitLink健身动态',
                text: shareText,
                url: window.location.href
            }).then(() => {
                this.showToast('分享成功', 'success');
            }).catch(() => {
                this.copyToClipboard(shareText);
            });
        } else {
            this.copyToClipboard(shareText);
        }
    }
    
    // 复制到剪贴板
    copyToClipboard(text) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        this.showToast('链接已复制到剪贴板', 'success');
    }
    
    // 显示发布模态框
    showPublishModal() {
        if (!this.currentUser) {
            this.showToast('请先登录', 'warning');
            return;
        }
        
        const modal = document.getElementById('publishModal');
        modal.classList.add('show');
    }
    
    // 发布动态
    publishPost() {
        const content = document.getElementById('postContent').value.trim();
        const selectedTags = Array.from(document.querySelectorAll('.tag-option.selected')).map(tag => tag.dataset.tag);
        
        if (!content) {
            this.showToast('请输入动态内容', 'warning');
            return;
        }
        
        if (selectedTags.length === 0) {
            this.showToast('请至少选择一个标签', 'warning');
            return;
        }
        
        const post = DataManager.addPost(this.currentUser.id, content, this.uploadedImage, selectedTags);
        
        if (post) {
            this.showToast('发布成功', 'success');
            this.closeModals();
            this.resetPublishForm();
            this.loadPosts();
        }
    }
    
    // 处理图片上传
    handleImageUpload(files) {
        if (files.length === 0) return;
        
        const file = files[0];
        if (!file.type.startsWith('image/')) {
            this.showToast('请选择图片文件', 'warning');
            return;
        }
        
        if (file.size > 5 * 1024 * 1024) {
            this.showToast('图片大小不能超过5MB', 'warning');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = (e) => {
            this.uploadedImage = e.target.result;
            this.updateUploadPreview();
        };
        reader.readAsDataURL(file);
    }
    
    // 更新上传预览
    updateUploadPreview() {
        const uploadArea = document.getElementById('imageUploadArea');
        if (this.uploadedImage) {
            uploadArea.innerHTML = `
                <img src="${this.uploadedImage}" alt="预览" style="max-width: 100%; max-height: 200px; border-radius: 8px;">
                <div class="mt-2">
                    <button type="button" class="btn btn-sm btn-outline-danger" onclick="app.removeUploadedImage()">删除图片</button>
                </div>
            `;
        }
    }
    
    // 删除上传的图片
    removeUploadedImage() {
        this.uploadedImage = null;
        const uploadArea = document.getElementById('imageUploadArea');
        uploadArea.innerHTML = `
            <div class="upload-icon">
                <i class="fas fa-cloud-upload-alt"></i>
            </div>
            <div class="upload-text">点击或拖拽图片到此处</div>
            <div class="upload-hint">支持 JPG、PNG、GIF 格式，最大 5MB</div>
        `;
        
        // 重新绑定事件
        const imageUpload = document.getElementById('imageUpload');
        uploadArea.addEventListener('click', () => {
            imageUpload.click();
        });
    }
    
    // 重置发布表单
    resetPublishForm() {
        document.getElementById('postContent').value = '';
        document.querySelectorAll('.tag-option.selected').forEach(tag => {
            tag.classList.remove('selected');
        });
        this.uploadedImage = null;
        this.updateUploadPreview();
    }
    
    // 切换筛选标签
    toggleFilterTag(tag) {
        const index = this.selectedTags.indexOf(tag);
        if (index > -1) {
            this.selectedTags.splice(index, 1);
        } else {
            this.selectedTags.push(tag);
        }
        
        this.filterPosts();
        this.updateFilterTagUI();
        this.renderHomePage();
    }
    
    // 更新筛选标签UI
    updateFilterTagUI() {
        document.querySelectorAll('.filter-tag').forEach(tag => {
            const tagName = tag.dataset.tag;
            tag.classList.toggle('active', this.selectedTags.includes(tagName));
        });
    }
    
    // 加载更多动态
    loadMorePosts() {
        if (this.isLoading) return;
        
        this.isLoading = true;
        this.showLoading();
        
        setTimeout(() => {
            // 模拟加载更多数据
            const morePosts = DataManager.getMorePosts(this.posts.length);
            if (morePosts.length > 0) {
                this.posts.push(...morePosts);
                this.filterPosts();
                
                const container = document.getElementById('postsContainer');
                const newPostsHTML = morePosts.map(post => this.renderPostCard(post)).join('');
                container.insertAdjacentHTML('beforeend', newPostsHTML);
                
                this.bindPostEvents();
            }
            
            this.isLoading = false;
            this.hideLoading();
        }, 500);
    }
    
    // 显示加载状态
    showLoading() {
        const loadingIndicator = document.getElementById('loadingIndicator');
        if (loadingIndicator) {
            loadingIndicator.style.display = 'block';
        }
    }
    
    // 隐藏加载状态
    hideLoading() {
        const loadingIndicator = document.getElementById('loadingIndicator');
        if (loadingIndicator) {
            loadingIndicator.style.display = 'none';
        }
    }
    
    // 关闭所有模态框
    closeModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('show');
        });
    }
    
    // 显示提示信息
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    }
    
    // 格式化时间
    formatTime(timestamp) {
        const now = new Date();
        const time = new Date(timestamp);
        const diff = now - time;
        
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);
        
        if (minutes < 1) return '刚刚';
        if (minutes < 60) return `${minutes}分钟前`;
        if (hours < 24) return `${hours}小时前`;
        if (days < 7) return `${days}天前`;
        
        return time.toLocaleDateString('zh-CN');
    }
    
    // 更新UI
    updateUI() {
        this.updatePageContent();
    }
}

// 全局应用实例
let app;

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
    app = new FitLinkApp();
});

// 标签选择功能
document.addEventListener('DOMContentLoaded', () => {
    // 标签选择器
    document.querySelectorAll('.tag-option').forEach(tag => {
        tag.addEventListener('click', () => {
            tag.classList.toggle('selected');
        });
    });
});