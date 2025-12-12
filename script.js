// Google Apps Script Web App URL
// 請將此URL替換為您的Google Apps Script部署後的Web App URL
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzRn4jm04B1maTgpok_J8nDqmEc4M50K5WghNdfyRSsocJt9Z9jtXeR9pmYMPvkaeKR/exec';

// 頁面切換函數
function goToPage1() {
    document.getElementById('page1').classList.add('active');
    document.getElementById('page2').classList.remove('active');
    document.getElementById('successPage').classList.remove('active');
}

function goToPage2() {
    // 驗證第一頁表單
    const basicForm = document.getElementById('basicInfoForm');
    if (basicForm.checkValidity()) {
        document.getElementById('page1').classList.remove('active');
        document.getElementById('page2').classList.add('active');
        document.getElementById('successPage').classList.remove('active');
    } else {
        basicForm.reportValidity();
    }
}

// 收集表單數據
function collectFormData() {
    // 收集基本資料
    const basicData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        gender: document.getElementById('gender').value,
        age: document.getElementById('age').value,
        transportation: document.getElementById('transportation').value,
        interest: document.getElementById('interest').value.trim(),
        feedback: document.getElementById('feedback').value.trim()
    };

    // 收集生活習慣（多選）
    const foodCheckboxes = document.querySelectorAll('input[name="food"]:checked');
    const drinkCheckboxes = document.querySelectorAll('input[name="drink"]:checked');
    const stayCheckboxes = document.querySelectorAll('input[name="stay"]:checked');
    const travelCheckboxes = document.querySelectorAll('input[name="travel"]:checked');

    const lifestyleData = {
        food: Array.from(foodCheckboxes).map(cb => cb.value).join(', '),
        drink: Array.from(drinkCheckboxes).map(cb => cb.value).join(', '),
        stay: Array.from(stayCheckboxes).map(cb => cb.value).join(', '),
        travel: Array.from(travelCheckboxes).map(cb => cb.value).join(', ')
    };

    // 生成時間戳記
    const timestamp = new Date().toLocaleString('zh-TW', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });

    // 合併所有數據
    return {
        ...basicData,
        ...lifestyleData,
        timestamp: timestamp
    };
}

// 驗證多選欄位
function validateCheckboxes() {
    const foodChecked = document.querySelectorAll('input[name="food"]:checked').length > 0;
    const drinkChecked = document.querySelectorAll('input[name="drink"]:checked').length > 0;
    const stayChecked = document.querySelectorAll('input[name="stay"]:checked').length > 0;
    const travelChecked = document.querySelectorAll('input[name="travel"]:checked').length > 0;

    if (!foodChecked) {
        alert('請至少選擇一項飲食偏好');
        return false;
    }
    if (!drinkChecked) {
        alert('請至少選擇一項飲品偏好');
        return false;
    }
    if (!stayChecked) {
        alert('請至少選擇一項住宿偏好');
        return false;
    }
    if (!travelChecked) {
        alert('請至少選擇一項旅遊偏好');
        return false;
    }
    return true;
}

// 提交表單
async function submitForm(event) {
    event.preventDefault();

    // 驗證多選欄位
    if (!validateCheckboxes()) {
        return;
    }

    // 收集數據
    const formData = collectFormData();

    // 檢查Google Script URL是否已設置
    if (GOOGLE_SCRIPT_URL === 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE') {
        alert('請先設置Google Apps Script URL！\n請在script.js文件中將GOOGLE_SCRIPT_URL替換為您的實際URL。');
        return;
    }

    // 顯示載入狀態
    const submitButton = event.target.querySelector('.btn-submit');
    const formWrapper = document.querySelector('.form-wrapper');
    submitButton.disabled = true;
    formWrapper.classList.add('loading');

    try {
        // 使用fetch API提交數據
        const response = await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors', // Google Apps Script需要no-cors模式
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        // 由於使用no-cors模式，無法直接檢查response狀態
        // 但我們假設提交成功（實際情況中，Google Apps Script會處理）
        
        // 顯示成功頁面
        document.getElementById('page2').classList.remove('active');
        document.getElementById('successPage').classList.add('active');
        
    } catch (error) {
        console.error('提交錯誤:', error);
        alert('提交失敗，請稍後再試。\n錯誤訊息: ' + error.message);
    } finally {
        // 移除載入狀態
        submitButton.disabled = false;
        formWrapper.classList.remove('loading');
    }
}

// 重置表單
function resetForm() {
    // 重置第一頁
    document.getElementById('basicInfoForm').reset();
    
    // 重置第二頁
    document.getElementById('lifestyleForm').reset();
    
    // 回到第一頁
    document.getElementById('successPage').classList.remove('active');
    document.getElementById('page1').classList.add('active');
}

// 綁定表單提交事件
document.addEventListener('DOMContentLoaded', function() {
    const lifestyleForm = document.getElementById('lifestyleForm');
    lifestyleForm.addEventListener('submit', submitForm);
});

