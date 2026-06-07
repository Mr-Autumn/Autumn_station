// ==================== 免责弹窗功能 ====================

/**
 * 复制提取码口令
 */
function copyExtractCode() {
    const extractCode = '¥cJCmSTbuRb¥';

    // 创建临时文本区域
    const textarea = document.createElement('textarea');
    textarea.value = extractCode;
    textarea.style.position = 'fixed';
    textarea.style.left = '0';
    textarea.style.top = '0';
    document.body.appendChild(textarea);

    // 选择并复制
    textarea.focus();
    textarea.select();

    try {
        document.execCommand('copy');
        // 显示成功提示
        showCopySuccess();
    } catch (err) {
        console.error('复制失败:', err);
        alert('复制失败，请手动复制：' + extractCode);
    }

    // 移除临时元素
    document.body.removeChild(textarea);
}

/**
 * 显示复制成功提示
 */
function showCopySuccess() {
    const button = document.querySelector('.copy-button');
    const originalText = button.textContent;

    button.textContent = '✓ 已复制';
    button.style.backgroundColor = '#4CAF50';

    setTimeout(() => {
        button.textContent = originalText;
        button.style.backgroundColor = '';
    }, 2000);
}

/**
 * 显示图片大图弹窗
 */
function showImageModal(imageSrc) {
    // 创建图片弹窗
    const modal = document.createElement('div');
    modal.className = 'image-modal';

    const modalContent = document.createElement('div');
    modalContent.className = 'image-modal-content';

    const img = document.createElement('img');
    img.src = imageSrc;

    const closeBtn = document.createElement('div');
    closeBtn.className = 'image-modal-close';
    closeBtn.innerHTML = '×';
    closeBtn.onclick = () => {
        modal.classList.remove('active');
        setTimeout(() => {
            document.body.removeChild(modal);
        }, 300);
    };

    modalContent.appendChild(closeBtn);
    modalContent.appendChild(img);
    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    // 显示弹窗
    requestAnimationFrame(() => {
        modal.classList.add('active');
    });

    // 点击背景关闭
    modal.onclick = (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            setTimeout(() => {
                document.body.removeChild(modal);
            }, 300);
        }
    };

    // ESC键关闭
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
            setTimeout(() => {
                document.body.removeChild(modal);
            }, 300);
        }
    });
}

/**
 * 初始化免责弹窗
 */
function initDisclaimerModal() {
    const modal = document.getElementById('disclaimer-modal');
    const acceptBtn = document.getElementById('accept-btn');

    // 点击同意按钮
    acceptBtn.addEventListener('click', () => {
        localStorage.setItem('disclaimerAccepted', 'true');
        modal.classList.remove('active');
        document.body.style.overflow = ''; // 恢复滚动
    });
}

/**
 * 检查并显示免责弹窗（仅在资源页）
 */
function checkDisclaimerForResources() {
    const modal = document.getElementById('disclaimer-modal');
    const hasAccepted = localStorage.getItem('disclaimerAccepted');

    // 如果用户未同意且当前在资源页，显示弹窗
    if (!hasAccepted && window.location.hash === '#resources') {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // 禁止滚动
    }
}

// ==================== 页面切换功能 ====================

/**
 * 初始化页面切换功能
 */
function initPageSwitching() {
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const pageName = item.getAttribute('data-page');

            // 更新导航项状态
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // 切换页面显示
            pages.forEach(page => {
                page.classList.remove('active');
                if (page.id === `${pageName}-page`) {
                    page.classList.add('active');
                }
            });

            // 更新URL哈希
            window.location.hash = pageName;

            // 检查免责弹窗（仅在资源页）
            checkDisclaimerForResources();

            // 在移动端关闭侧边栏
            if (window.innerWidth <= 1023) {
                closeSidebar();
            }
        });
    });

    // 根据URL哈希初始化页面
    handleHashChange();
}

/**
 * 处理URL哈希变化
 */
function handleHashChange() {
    const hash = window.location.hash.slice(1) || 'navigation';
    const navItem = document.querySelector(`.nav-item[data-page="${hash}"]`);

    if (navItem) {
        navItem.click();
    }
}

// 监听URL哈希变化
window.addEventListener('hashchange', handleHashChange);

// ==================== 资源分类展开/折叠功能 ====================

/**
 * 初始化资源分类展开/折叠功能
 */
function initResourceCategories() {
    const categoryHeaders = document.querySelectorAll('.category-header');

    categoryHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const category = header.parentElement;
            const isExpanded = category.classList.contains('expanded');

            // 折叠所有其他分类
            document.querySelectorAll('.resource-category').forEach(cat => {
                cat.classList.remove('expanded');
            });

            // 切换当前分类状态
            if (!isExpanded) {
                category.classList.add('expanded');
            }
        });
    });

    // 默认展开第一个资源分类（排除获取提取码说明）
    const firstResourceCategory = document.querySelector('.resource-list .resource-category');
    if (firstResourceCategory) {
        firstResourceCategory.classList.add('expanded');
    }
}

// ==================== 移动端菜单功能 ====================

/**
 * 初始化移动端菜单功能
 */
function initMobileMenu() {
    // 创建移动端菜单按钮
    const menuButton = document.createElement('button');
    menuButton.className = 'mobile-menu-button';
    menuButton.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
    `;
    document.body.appendChild(menuButton);

    // 创建遮罩层
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    document.body.appendChild(overlay);

    const sidebar = document.querySelector('.sidebar');

    // 点击菜单按钮切换侧边栏
    menuButton.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('active');
        
        // 更新菜单按钮图标
        const isOpen = sidebar.classList.contains('open');
        menuButton.innerHTML = isOpen ? `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
        ` : `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
        `;
    });

    // 点击遮罩层关闭侧边栏
    overlay.addEventListener('click', closeSidebar);
}

/**
 * 关闭侧边栏
 */
function closeSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.overlay');
    const menuButton = document.querySelector('.mobile-menu-button');

    sidebar.classList.remove('open');
    overlay.classList.remove('active');
    
    // 恢复菜单按钮图标
    if (menuButton) {
        menuButton.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
        `;
    }
}

// ==================== 键盘导航支持 ====================

/**
 * 初始化键盘导航支持
 */
function initKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // ESC键关闭侧边栏
        if (e.key === 'Escape') {
            closeSidebar();
        }
    });
}

// ==================== 平滑滚动 ====================

/**
 * 初始化平滑滚动
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ==================== 页面加载完成后初始化 ====================

document.addEventListener('DOMContentLoaded', () => {
    initDisclaimerModal();
    initPageSwitching();
    initResourceCategories();
    initMobileMenu();
    initKeyboardNavigation();
    initSmoothScroll();

    // 添加页面加载动画
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease-in-out';
    requestAnimationFrame(() => {
        document.body.style.opacity = '1';
    });
});

// ==================== 窗口大小变化处理 ====================

window.addEventListener('resize', () => {
    // 在桌面模式下关闭移动端菜单
    if (window.innerWidth > 1023) {
        closeSidebar();
    }
});