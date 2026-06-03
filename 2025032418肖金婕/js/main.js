/**
 * 个人主页 - JavaScript 功能
 * 学号：2025032418  姓名：肖金婕
 * 包含：表单验证、返回顶部、导航高亮、移动端菜单、滚动动画
 */

'use strict';

document.addEventListener('DOMContentLoaded', function () {

    // ==========================================
    // 1. 导航栏 - 当前页面高亮
    // ==========================================
    (function () {
        var currentPage = window.location.pathname.split('/').pop() || 'index.html';
        var navLinks = document.querySelectorAll('.nav-links a');
        navLinks.forEach(function (link) {
            var href = link.getAttribute('href');
            if (href === currentPage || (currentPage === '' && href === 'index.html')) {
                link.classList.add('active');
            }
        });
    })();

    // ==========================================
    // 2. 移动端菜单切换
    // ==========================================
    (function () {
        var toggleBtn = document.querySelector('.nav-toggle');
        var navLinks = document.querySelector('.nav-links');
        if (toggleBtn && navLinks) {
            toggleBtn.addEventListener('click', function () {
                navLinks.classList.toggle('show');
                // 切换按钮动画
                var spans = toggleBtn.querySelectorAll('span');
                if (navLinks.classList.contains('show')) {
                    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                    spans[1].style.opacity = '0';
                    spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
                } else {
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                }
            });

            // 点击导航链接后关闭菜单
            navLinks.querySelectorAll('a').forEach(function (link) {
                link.addEventListener('click', function () {
                    navLinks.classList.remove('show');
                    var spans = toggleBtn.querySelectorAll('span');
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                });
            });
        }
    })();

    // ==========================================
    // 3. 返回顶部按钮
    // ==========================================
    (function () {
        var backToTopBtn = document.getElementById('backToTop');
        if (backToTopBtn) {
            // 监听滚动事件，控制按钮显示/隐藏
            window.addEventListener('scroll', function () {
                if (window.scrollY > 400) {
                    backToTopBtn.classList.add('visible');
                } else {
                    backToTopBtn.classList.remove('visible');
                }
            });

            // 点击返回顶部
            backToTopBtn.addEventListener('click', function () {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    })();

    // ==========================================
    // 4. 表单验证（联系页面）
    // ==========================================

    // 显示上传文件名
    window.showFileName = function (input) {
        var fileNameEl = document.getElementById('fileName');
        if (fileNameEl) {
            if (input.files.length > 0) {
                var file = input.files[0];
                var sizeMB = (file.size / 1024 / 1024).toFixed(2);
                fileNameEl.textContent = '已选择：' + file.name + '（' + sizeMB + ' MB）';
                fileNameEl.style.color = 'var(--success)';
            } else {
                fileNameEl.textContent = '';
            }
        }
    };

    (function () {
        var contactForm = document.getElementById('contactForm');
        if (!contactForm) return;

        var formSuccess = document.getElementById('formSuccess');
        var formContainer = document.getElementById('formContainer');

        // 实时验证函数
        function showError(input, message) {
            var formGroup = input.closest('.form-group');
            var errorEl = formGroup.querySelector('.error-message');
            input.classList.add('error');
            input.classList.remove('success');
            if (errorEl) {
                errorEl.textContent = '⚠ ' + message;
                errorEl.classList.add('visible');
            }
        }

        function showSuccess(input) {
            var formGroup = input.closest('.form-group');
            var errorEl = formGroup.querySelector('.error-message');
            input.classList.remove('error');
            input.classList.add('success');
            if (errorEl) {
                errorEl.classList.remove('visible');
            }
        }

        // 各字段实时验证
        // 姓名验证
        var nameInput = document.getElementById('name');
        if (nameInput) {
            nameInput.addEventListener('input', function () {
                var value = this.value.trim();
                if (value === '') {
                    showError(this, '请输入您的姓名');
                } else if (value.length < 2) {
                    showError(this, '姓名至少需要2个字符');
                } else if (!/^[\u4e00-\u9fa5a-zA-Z\s·]+$/.test(value)) {
                    showError(this, '姓名只能包含中英文和空格');
                } else {
                    showSuccess(this);
                }
            });

            nameInput.addEventListener('blur', function () {
                if (this.value.trim() === '') {
                    showError(this, '请输入您的姓名');
                }
            });
        }

        // 邮箱验证
        var emailInput = document.getElementById('email');
        if (emailInput) {
            emailInput.addEventListener('input', function () {
                var value = this.value.trim();
                if (value === '') {
                    showError(this, '请输入您的电子邮箱');
                } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                    showError(this, '请输入有效的电子邮箱地址');
                } else {
                    showSuccess(this);
                }
            });

            emailInput.addEventListener('blur', function () {
                if (this.value.trim() === '') {
                    showError(this, '请输入您的电子邮箱');
                }
            });
        }

        // 主题验证
        var subjectSelect = document.getElementById('subject');
        if (subjectSelect) {
            subjectSelect.addEventListener('change', function () {
                if (this.value === '') {
                    showError(this, '请选择留言主题');
                } else {
                    showSuccess(this);
                }
            });

            subjectSelect.addEventListener('blur', function () {
                if (this.value === '') {
                    showError(this, '请选择留言主题');
                }
            });
        }

        // 留言内容验证
        var messageInput = document.getElementById('message');
        if (messageInput) {
            messageInput.addEventListener('input', function () {
                var value = this.value.trim();
                var charCount = document.getElementById('charCount');
                if (charCount) {
                    charCount.textContent = value.length;
                }
                if (value === '') {
                    showError(this, '请输入留言内容');
                } else if (value.length < 10) {
                    showError(this, '留言内容至少需要10个字符');
                } else {
                    showSuccess(this);
                }
            });

            messageInput.addEventListener('blur', function () {
                if (this.value.trim() === '') {
                    showError(this, '请输入留言内容');
                }
            });
        }

        // 表单提交验证 + 发送到 Formspree
        var submitBtn = contactForm.querySelector('.form-submit');

        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();

            var isValid = true;
            var firstError = null;

            // 验证姓名
            var nameVal = nameInput ? nameInput.value.trim() : '';
            if (nameVal === '') {
                showError(nameInput, '请输入您的姓名');
                isValid = false;
                if (!firstError) firstError = nameInput;
            } else if (nameVal.length < 2) {
                showError(nameInput, '姓名至少需要2个字符');
                isValid = false;
                if (!firstError) firstError = nameInput;
            }

            // 验证邮箱
            var emailVal = emailInput ? emailInput.value.trim() : '';
            if (emailVal === '') {
                showError(emailInput, '请输入您的电子邮箱');
                isValid = false;
                if (!firstError) firstError = emailInput;
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
                showError(emailInput, '请输入有效的电子邮箱地址');
                isValid = false;
                if (!firstError) firstError = emailInput;
            }

            // 验证主题
            if (subjectSelect && subjectSelect.value === '') {
                showError(subjectSelect, '请选择留言主题');
                isValid = false;
                if (!firstError) firstError = subjectSelect;
            }

            // 验证留言内容
            var msgVal = messageInput ? messageInput.value.trim() : '';
            if (msgVal === '') {
                showError(messageInput, '请输入留言内容');
                isValid = false;
                if (!firstError) firstError = messageInput;
            } else if (msgVal.length < 10) {
                showError(messageInput, '留言内容至少需要10个字符');
                isValid = false;
                if (!firstError) firstError = messageInput;
            }

            if (!isValid) {
                if (firstError) firstError.focus();
                return;
            }

            // 验证通过，通过 AJAX 提交到 Formspree
            if (submitBtn) {
                submitBtn.textContent = '⏳ 发送中...';
                submitBtn.disabled = true;
            }

            var formData = new FormData(contactForm);

            var xhr = new XMLHttpRequest();
            xhr.open('POST', 'https://formspree.io/f/xzdqpgoa', true);
            xhr.setRequestHeader('Accept', 'application/json');

            xhr.onload = function () {
                if (submitBtn) {
                    submitBtn.textContent = '📨 发送留言';
                    submitBtn.disabled = false;
                }

                if (xhr.status === 200) {
                    // 发送成功
                    if (formContainer) formContainer.style.display = 'none';
                    if (formSuccess) formSuccess.classList.add('visible');

                    // 5秒后重置
                    setTimeout(function () {
                        contactForm.reset();
                        contactForm.querySelectorAll('.error, .success').forEach(function (el) {
                            el.classList.remove('error', 'success');
                        });
                        contactForm.querySelectorAll('.error-message').forEach(function (el) {
                            el.classList.remove('visible');
                        });
                        var charCountEl = document.getElementById('charCount');
                        if (charCountEl) charCountEl.textContent = '0';
                        var fileNameEl = document.getElementById('fileName');
                        if (fileNameEl) fileNameEl.textContent = '';
                    }, 5000);
                } else {
                    // 发送失败
                    alert('发送失败，请稍后重试。\n如果持续失败，请直接发邮件到 xiao03152007@163.com');
                }
            };

            xhr.onerror = function () {
                if (submitBtn) {
                    submitBtn.textContent = '📨 发送留言';
                    submitBtn.disabled = false;
                }
                alert('网络错误，请检查网络后重试。');
            };

            xhr.send(formData);
        });
    })();

    // ==========================================
    // 5. 滚动动画 - 技能条动画（关于页面）
    // ==========================================
    (function () {
        var skillBars = document.querySelectorAll('.skill-bar-fill');
        if (skillBars.length === 0) return;

        var animated = false;

        function animateSkillBars() {
            if (animated) return;
            var firstBar = skillBars[0];
            var rect = firstBar.getBoundingClientRect();
            // 当技能条进入视口时触发动画
            if (rect.top < window.innerHeight - 50) {
                animated = true;
                skillBars.forEach(function (bar) {
                    var targetWidth = bar.getAttribute('data-width') || bar.style.width;
                    // 先重置为0再动画到目标宽度
                    bar.style.width = '0';
                    setTimeout(function () {
                        bar.style.width = targetWidth;
                    }, 100);
                });
            }
        }

        // 初始化时检查
        animateSkillBars();
        // 滚动时检查
        window.addEventListener('scroll', animateSkillBars);
    })();

    // ==========================================
    // 6. 页面加载完成后添加加载完成的CSS类
    // ==========================================
    document.body.classList.add('js-loaded');

});
