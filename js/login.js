// 选项卡切换功能
document.getElementById('登录选项卡').addEventListener('click', function () {
    this.classList.add('激活');
    document.getElementById('注册选项卡').classList.remove('激活');

    // 切换表单显示
    document.getElementById('登录表单').style.display = 'block';
    document.getElementById('注册表单').style.display = 'none';

    //  清空字段
    document.getElementById('用户名').value = '';
    document.getElementById('密码').value = '';
});

document.getElementById('注册选项卡').addEventListener('click', function () {
    this.classList.add('激活');
    document.getElementById('登录选项卡').classList.remove('激活');
    // 这里可以添加切换到注册表单的逻辑
    // 切换表单显示
    document.getElementById('注册表单').style.display = 'block';
    document.getElementById('登录表单').style.display = 'none';

    //  清空字段
    document.getElementById('注册用户名').value = '';
    document.getElementById('注册密码').value = '';
    document.getElementById('确认密码').value = '';
});

// 表单提交处理
document.getElementById('登录表单').addEventListener('submit', function (e) {
    e.preventDefault();
    // 这里可以添加登录验证逻辑
     const username = document.getElementById("用户名").value;
     const password = document.getElementById("密码").value;
    alert('登录功能待实现');
    window.location.href = "start_game.html";
});






function validatePassword(password) {
    // 定义验证规则
    const rules = {
        minLength: 8,
        maxLength: 20
    };

    // 验证结果对象
    const result = {
        isValid: true,
        errors: [],
        details: {
            length: false
        },
    };

    // 1. 验证长度
    if (password.length < rules.minLength) {
        result.isValid = false;
        result.errors.push(`密码长度至少为${rules.minLength}个字符`);
    } else if (password.length > rules.maxLength) {
        result.isValid = false;
        result.errors.push(`密码长度不能超过${rules.maxLength}个字符`);
    } else {
        result.details.length = true;
    }
    return result;

}




// 表单提交处理
document.getElementById('注册表单').addEventListener('submit', function (e) {
    e.preventDefault();

    const username = document.getElementById("注册用户名").value;
    const password = document.getElementById("注册密码").value;
    const confirmPassword = document.getElementById("确认密码").value;

    const result = validatePassword(password);

    if (!result.isValid) {
        alert(result.errors.join('\n'));
        return;
    } 

    if (password !== confirmPassword) {
        alert('两次输入的密码不一致');
        return;
    }

    alert('注册功能待实现');
});



