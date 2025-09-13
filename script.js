// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 导航菜单点击效果
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // 移除所有链接的active类
            navLinks.forEach(l => l.classList.remove('active'));
            // 为当前点击的链接添加active类
            this.classList.add('active');
        });
    });
    
    // 为事件和英雄区块添加点击效果
    const events = document.querySelectorAll('.event, .hero');
    
    events.forEach(item => {
        item.addEventListener('click', function() {
            this.style.backgroundColor = '#f0f0f0';
            setTimeout(() => {
                this.style.backgroundColor = '#f5f5f5';
            }, 300);
        });
    });
    
    // 海报点击放大效果
    const poster = document.querySelector('.poster-image');
    if (poster) {
        poster.addEventListener('click', function() {
            this.classList.toggle('enlarged');
            if (this.classList.contains('enlarged')) {
                this.style.maxWidth = '90%';
                this.style.cursor = 'zoom-out';
            } else {
                this.style.maxWidth = '100%';
                this.style.cursor = 'zoom-in';
            }
        });
        
        // 初始设置
        poster.style.cursor = 'zoom-in';
        poster.style.transition = 'max-width 0.3s ease';
    }
    
    // 简单的控制台输出
    console.log('抗日战争80周年纪念网站已加载完成');
    
    // 显示当前年份
    const year = new Date().getFullYear();
    document.querySelector('footer p:first-child').textContent = 
        `抗日战争80周年纪念网站 © ${year}`;
});