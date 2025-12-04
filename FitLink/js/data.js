// FitLink健身社区 - 数据模拟系统

// 模拟用户数据
const mockUsers = [
    {
        id: 'user123',
        name: '健身达人',
        avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        bio: '热爱健身，坚持每一天！',
        goal: '增肌',
        totalCheckins: 45,
        totalLikes: 238
    },
    {
        id: 'user456',
        name: '瑜伽女神',
        avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        bio: '瑜伽爱好者，追求身心平衡',
        goal: '保持健康',
        totalCheckins: 32,
        totalLikes: 156
    },
    {
        id: 'user789',
        name: '跑步小王子',
        avatar: 'https://randomuser.me/api/portraits/men/68.jpg',
        bio: '马拉松爱好者，每天5公里',
        goal: '提高耐力',
        totalCheckins: 89,
        totalLikes: 412
    },
    {
        id: 'user101',
        name: '力量女神',
        avatar: 'https://randomuser.me/api/portraits/women/22.jpg',
        bio: '力量训练爱好者，挑战极限',
        goal: '增肌',
        totalCheckins: 67,
        totalLikes: 298
    },
    {
        id: 'user102',
        name: '减脂达人',
        avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
        bio: '科学减脂，健康生活',
        goal: '减脂',
        totalCheckins: 23,
        totalLikes: 87
    }
];

// 模拟帖子数据
const mockPosts = [
    {
        id: 'post001',
        user: mockUsers[0],
        content: '今天练胸日，卧推终于突破100kg了！感觉胸肌在燃烧，这种感觉很棒！继续加油，目标120kg！',
        tags: ['胸部', '健身房'],
        images: [
            'https://source.unsplash.com/random/300x300/?gym,workout?sig=1',
            'https://source.unsplash.com/random/300x300/?fitness,training?sig=2'
        ],
        duration: 90,
        likes: 23,
        comments: [
            {
                id: 'comment001',
                user: mockUsers[1],
                content: '太棒了！继续努力！',
                time: '2023-10-27T10:30:00Z'
            },
            {
                id: 'comment002',
                user: mockUsers[2],
                content: '厉害，我也要加油了！',
                time: '2023-10-27T11:15:00Z'
            }
        ],
        likedUsers: ['user456', 'user789'],
        time: '2023-10-27T09:30:00Z'
    },
    {
        id: 'post002',
        user: mockUsers[1],
        content: '早晨瑜伽练习，感觉整个人都充满了能量。推荐大家试试拜日式，对身体很有好处！',
        tags: ['拉伸', '居家'],
        images: [
            'https://source.unsplash.com/random/300x300/?yoga,pose?sig=3'
        ],
        duration: 45,
        likes: 18,
        comments: [
            {
                id: 'comment003',
                user: mockUsers[0],
                content: '瑜伽真的很棒，我也要开始练习！',
                time: '2023-10-27T08:45:00Z'
            }
        ],
        likedUsers: ['user123'],
        time: '2023-10-27T07:00:00Z'
    },
    {
        id: 'post003',
        user: mockUsers[2],
        content: '今天跑了10公里，用时45分钟，比上次快了2分钟！跑步真的会上瘾，每一步都是进步！',
        tags: ['有氧', '腿部'],
        images: [
            'https://source.unsplash.com/random/300x300/?running,track?sig=4',
            'https://source.unsplash.com/random/300x300/?runner,fitness?sig=5'
        ],
        duration: 45,
        likes: 31,
        comments: [],
        likedUsers: ['user123', 'user456', 'user101'],
        time: '2023-10-27T06:00:00Z'
    },
    {
        id: 'post004',
        user: mockUsers[3],
        content: '深蹲日！今天做了5组深蹲，每组12个。腿部力量越来越强了，感觉很有成就感！',
        tags: ['腿部', '健身房'],
        images: [
            'https://source.unsplash.com/random/300x300/?squat,gym?sig=6'
        ],
        duration: 75,
        likes: 27,
        comments: [
            {
                id: 'comment004',
                user: mockUsers[4],
                content: '深蹲真的很锻炼腿部肌肉！',
                time: '2023-10-27T14:20:00Z'
            }
        ],
        likedUsers: ['user123', 'user789'],
        time: '2023-10-27T13:00:00Z'
    },
    {
        id: 'post005',
        user: mockUsers[4],
        content: '核心训练很重要！今天做了平板支撑，坚持了3分钟。核心力量是其他训练的基础。',
        tags: ['核心', '居家'],
        images: [
            'https://source.unsplash.com/random/300x300/?core,plank?sig=7'
        ],
        duration: 30,
        likes: 15,
        comments: [],
        likedUsers: ['user101'],
        time: '2023-10-27T12:00:00Z'
    },
    {
        id: 'post006',
        user: mockUsers[0],
        content: '背部训练日！引体向上能做15个了，比上个月多了5个。坚持就是胜利！',
        tags: ['背部', '健身房'],
        images: [
            'https://source.unsplash.com/random/300x300/?pull-up,back?sig=8'
        ],
        duration: 60,
        likes: 19,
        comments: [],
        likedUsers: ['user456'],
        time: '2023-10-26T15:30:00Z'
    },
    {
        id: 'post007',
        user: mockUsers[1],
        content: '在家做拉伸运动，感觉很放松。推荐大家在训练后一定要做拉伸，对身体很有好处！',
        tags: ['拉伸', '居家'],
        images: [
            'https://source.unsplash.com/random/300x300/?stretching,relax?sig=9'
        ],
        duration: 20,
        likes: 12,
        comments: [],
        likedUsers: ['user123'],
        time: '2023-10-26T14:00:00Z'
    },
    {
        id: 'post008',
        user: mockUsers[2],
        content: '今天挑战了HIIT训练，20分钟的高强度训练，汗水直流！感觉脂肪在燃烧！',
        tags: ['有氧', '居家'],
        images: [
            'https://source.unsplash.com/random/300x300/?hiit,workout?sig=10'
        ],
        duration: 20,
        likes: 25,
        comments: [],
        likedUsers: ['user101', 'user102'],
        time: '2023-10-26T11:00:00Z'
    }
];

// 数据存储管理
class DataManager {
    constructor() {
        this.posts = this.loadPosts();
        this.users = this.loadUsers();
    }
    
    // 从localStorage加载数据
    loadPosts() {
        const saved = localStorage.getItem('fitlink_posts');
        return saved ? JSON.parse(saved) : mockPosts;
    }
    
    loadUsers() {
        const saved = localStorage.getItem('fitlink_users');
        return saved ? JSON.parse(saved) : mockUsers;
    }
    
    // 保存数据到localStorage
    savePosts() {
        localStorage.setItem('fitlink_posts', JSON.stringify(this.posts));
    }
    
    saveUsers() {
        localStorage.setItem('fitlink_users', JSON.stringify(this.users));
    }
    
    // 获取所有帖子
    getAllPosts() {
        return this.posts.sort((a, b) => new Date(b.time) - new Date(a.time));
    }
    
    // 获取帖子
    getPostById(postId) {
        return this.posts.find(post => post.id === postId);
    }
    
    // 添加新帖子
    addPost(post) {
        this.posts.unshift(post);
        this.savePosts();
    }
    
    // 删除帖子
    deletePost(postId) {
        this.posts = this.posts.filter(post => post.id !== postId);
        this.savePosts();
    }
    
    // 点赞帖子
    likePost(postId, userId) {
        const post = this.getPostById(postId);
        if (post && !post.likedUsers.includes(userId)) {
            post.likes++;
            post.likedUsers.push(userId);
            this.savePosts();
            return true;
        }
        return false;
    }
    
    // 取消点赞
    unlikePost(postId, userId) {
        const post = this.getPostById(postId);
        if (post && post.likedUsers.includes(userId)) {
            post.likes--;
            post.likedUsers = post.likedUsers.filter(id => id !== userId);
            this.savePosts();
            return true;
        }
        return false;
    }
    
    // 添加评论
    addComment(postId, comment) {
        const post = this.getPostById(postId);
        if (post) {
            post.comments.push(comment);
            this.savePosts();
            return true;
        }
        return false;
    }
    
    // 获取用户的帖子
    getUserPosts(userId) {
        return this.posts.filter(post => post.user.id === userId)
            .sort((a, b) => new Date(b.time) - new Date(a.time));
    }
    
    // 按标签筛选帖子
    getPostsByTag(tag) {
        return this.posts.filter(post => post.tags.includes(tag))
            .sort((a, b) => new Date(b.time) - new Date(a.time));
    }
    
    // 获取用户
    getUserById(userId) {
        return this.users.find(user => user.id === userId);
    }
    
    // 更新用户信息
    updateUser(userId, updates) {
        const userIndex = this.users.findIndex(user => user.id === userId);
        if (userIndex !== -1) {
            this.users[userIndex] = { ...this.users[userIndex], ...updates };
            this.saveUsers();
            return true;
        }
        return false;
    }
    
    // 获取用户统计信息
    getUserStats(userId) {
        const userPosts = this.getUserPosts(userId);
        const totalCheckins = userPosts.length;
        const totalLikes = userPosts.reduce((sum, post) => sum + post.likes, 0);
        
        return {
            totalCheckins,
            totalLikes
        };
    }
    
    // 获取训练日历数据
    getTrainingCalendar(userId, year, month) {
        const userPosts = this.getUserPosts(userId);
        const calendarData = {};
        
        userPosts.forEach(post => {
            const postDate = new Date(post.time);
            if (postDate.getFullYear() === year && postDate.getMonth() === month) {
                const day = postDate.getDate();
                if (!calendarData[day]) {
                    calendarData[day] = [];
                }
                calendarData[day].push(post);
            }
        });
        
        return calendarData;
    }
    
    // 清空所有数据（用于测试）
    clearAllData() {
        localStorage.removeItem('fitlink_posts');
        localStorage.removeItem('fitlink_users');
        this.posts = mockPosts;
        this.users = mockUsers;
    }
}

// 创建全局数据管理器实例
const dataManager = new DataManager();

// 全局数据访问函数
function getMockPosts() {
    return dataManager.getAllPosts();
}

function getMockUsers() {
    return dataManager.users;
}

function getPostById(postId) {
    return dataManager.getPostById(postId);
}

function getUserById(userId) {
    return dataManager.getUserById(userId);
}

function addMockPost(post) {
    dataManager.addPost(post);
}

function deleteMockPost(postId) {
    dataManager.deletePost(postId);
}

function likePost(postId, userId) {
    return dataManager.likePost(postId, userId);
}

function unlikePost(postId, userId) {
    return dataManager.unlikePost(postId, userId);
}

function addComment(postId, comment) {
    return dataManager.addComment(postId, comment);
}

function getMyPosts() {
    const currentUser = JSON.parse(localStorage.getItem('fitlink_user'));
    if (currentUser) {
        return dataManager.getUserPosts(currentUser.id);
    }
    return [];
}

function getPostsByTag(tag) {
    return dataManager.getPostsByTag(tag);
}

function updateUserProfile(userId, updates) {
    return dataManager.updateUser(userId, updates);
}

function getUserStats(userId) {
    return dataManager.getUserStats(userId);
}

function getTrainingCalendar(userId, year, month) {
    return dataManager.getTrainingCalendar(userId, year, month);
}

// 生成随机评论
function generateRandomComment() {
    const comments = [
        '太棒了！继续加油！',
        '厉害，我也要试试！',
        '坚持就是胜利！',
        '很有成就感吧！',
        '看起来很专业！',
        '向你学习！',
        '训练效果很明显！',
        '保持这个节奏！',
        '很有毅力！',
        '健康的生活方式！'
    ];
    
    return comments[Math.floor(Math.random() * comments.length)];
}

// 生成随机图片URL
function generateRandomImage() {
    const randomId = Math.floor(Math.random() * 1000);
    const imageTypes = ['fitness', 'workout', 'gym', 'training', 'exercise', 'running', 'yoga', 'stretching'];
    const type = imageTypes[Math.floor(Math.random() * imageTypes.length)];
    return `https://source.unsplash.com/random/300x300/?${type}?sig=${randomId}`;
}

// 生成随机训练时长
function generateRandomDuration() {
    const durations = [30, 45, 60, 75, 90, 120];
    return durations[Math.floor(Math.random() * durations.length)];
}

// 生成随机标签组合
function generateRandomTags() {
    const allTags = ['胸部', '背部', '腿部', '有氧', '核心', '拉伸', '居家', '健身房'];
    const tagCount = Math.floor(Math.random() * 3) + 1; // 1-3个标签
    const selectedTags = [];
    
    while (selectedTags.length < tagCount) {
        const tag = allTags[Math.floor(Math.random() * allTags.length)];
        if (!selectedTags.includes(tag)) {
            selectedTags.push(tag);
        }
    }
    
    return selectedTags;
}

// 生成随机内容
function generateRandomContent() {
    const contents = [
        '今天的训练感觉很棒，状态很好！',
        '坚持训练，每天都有进步！',
        '训练虽然辛苦，但结果值得！',
        '今天的训练强度适中，感觉很舒服。',
        '训练后感觉整个人都充满了能量！',
        '每次训练都是对自己的挑战！',
        '今天的训练比昨天更有进步！',
        '训练让我变得更加自信！',
        '健康的身体是最好的投资！',
        '今天的训练让我感觉很充实！'
    ];
    
    return contents[Math.floor(Math.random() * contents.length)];
}

// 生成新的模拟帖子
function generateMockPost(user) {
    const now = new Date();
    const randomDays = Math.floor(Math.random() * 30); // 最近30天内
    const randomHours = Math.floor(Math.random() * 24);
    const randomMinutes = Math.floor(Math.random() * 60);
    
    const postTime = new Date(now.getTime() - (randomDays * 24 * 60 * 60 * 1000) - (randomHours * 60 * 60 * 1000) - (randomMinutes * 60 * 1000));
    
    return {
        id: 'post' + Date.now() + Math.random().toString(36).substr(2, 9),
        user: user,
        content: generateRandomContent(),
        tags: generateRandomTags(),
        images: Math.random() > 0.3 ? [generateRandomImage()] : [],
        duration: generateRandomDuration(),
        likes: Math.floor(Math.random() * 50),
        comments: [],
        likedUsers: [],
        time: postTime.toISOString()
    };
}

// 初始化更多模拟数据
function initializeMoreMockData() {
    // 如果数据已经存在，不重复生成
    if (localStorage.getItem('fitlink_posts')) {
        return;
    }
    
    // 为每个用户生成一些额外的帖子
    mockUsers.forEach(user => {
        const postCount = Math.floor(Math.random() * 3) + 2; // 每个用户2-4个帖子
        for (let i = 0; i < postCount; i++) {
            const post = generateMockPost(user);
            // 随机添加一些评论
            if (Math.random() > 0.7) {
                const commentCount = Math.floor(Math.random() * 3) + 1;
                for (let j = 0; j < commentCount; j++) {
                    const randomUser = mockUsers[Math.floor(Math.random() * mockUsers.length)];
                    if (randomUser.id !== user.id) {
                        post.comments.push({
                            id: 'comment' + Date.now() + Math.random().toString(36).substr(2, 9),
                            user: randomUser,
                            content: generateRandomComment(),
                            time: new Date(Date.now() - Math.random() * 86400000).toISOString()
                        });
                    }
                }
            }
            // 随机添加一些点赞
            const likeCount = Math.floor(Math.random() * 10) + 5;
            for (let k = 0; k < likeCount; k++) {
                const randomUser = mockUsers[Math.floor(Math.random() * mockUsers.length)];
                if (randomUser.id !== user.id && !post.likedUsers.includes(randomUser.id)) {
                    post.likedUsers.push(randomUser.id);
                    post.likes++;
                }
            }
            
            dataManager.addPost(post);
        }
    });
}

// 数据初始化函数
function initializeData() {
    initializeMoreMockData();
}

// 数据导出函数
function exportData() {
    return {
        posts: dataManager.posts,
        users: dataManager.users
    };
}

// 数据导入函数
function importData(data) {
    if (data.posts) {
        dataManager.posts = data.posts;
        dataManager.savePosts();
    }
    if (data.users) {
        dataManager.users = data.users;
        dataManager.saveUsers();
    }
}

// 数据备份函数
function backupData() {
    const data = exportData();
    const dataStr = JSON.stringify(data, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fitlink_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

// 数据恢复函数
function restoreData(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            importData(data);
            showToast('数据恢复成功！');
            location.reload();
        } catch (error) {
            showToast('数据恢复失败，请检查文件格式');
        }
    };
    reader.readAsText(file);
}

// 初始化数据
initializeData();