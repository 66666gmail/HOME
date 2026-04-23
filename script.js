const lines = [
    "提莫之家",
    "欢迎你的加入",
];

let currentLine = 0;
let currentChar = 0;

function type() {
    if (currentLine < lines.length) {
        if (currentChar < lines[currentLine].length) {
            document.getElementById('line').innerHTML += lines[currentLine][currentChar];
            currentChar++;
            setTimeout(type, 50); // 100毫秒后输出下一个字符
        } else {
            currentLine++;
            currentChar = 0;
            document.getElementById('line').innerHTML += '<br>'; // 换行
            setTimeout(type, 200); // 500毫秒后开始输出下一行
        }
    } else {
        showButtons(); // 显示按钮
    }
}

function showButtons() {
    const buttons = document.getElementById('additional-buttons');
    buttons.style.display = 'flex'; // 显示按钮
    buttons.style.opacity = 0; // 初始透明度
    let opacity = 0;
    const interval = setInterval(() => {
        if (opacity < 1) {
            opacity += 0.05; // 渐变效果
            buttons.style.opacity = opacity;
        } else {
            clearInterval(interval);
        }
    }, 50);
}

type(); // 开始逐字输出
