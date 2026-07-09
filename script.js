'use strict';

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnOpenModal = document.querySelector('.show-modal');
const btnCloseModal = document.querySelector('.close-modal');

const codeRange = document.querySelector('.between');
const levelsEl = document.querySelectorAll('.level-btn');
const numberEl = document.querySelector('.number');
const messageEl = document.querySelector('.message');

let currentMax = 20; // 一開始先當成easy模式
let secretNumber = Math.trunc(Math.random() * currentMax) + 1;

// State Variable / Application State
let score = 20;

let highscore = 0;
let displayMessage = function (message) {
  // 1. 每次顯示訊息前，先確保不是成功的樣式
  messageEl.classList.remove('message--success');
  // 2. 更新文字內容
  messageEl.textContent = message;
};

// 遊戲關卡
// 1. 選擇遊戲等級
for (const levelBtn of levelsEl) {
  levelBtn.addEventListener('click', function () {
    console.log(levelBtn.dataset.level);

    // 2. 設定 currentMax、更新 codeRange
    const level = levelBtn.dataset.level;
    if (level === 'easy') currentMax = 20;
    if (level === 'normal') currentMax = 50;
    if (level === 'expert') currentMax = 100;
    codeRange.textContent = `(Code Range: 1-${currentMax})`;

    // 3. active 樣式：點擊任一level時，該level需變色，其他不動
    // A. 清空三顆level-btn--active樣式
    for (const btn of levelsEl) {
      btn.classList.remove('level-btn--active');
      console.log(btn);
    }
    // B. 再讓被點擊的這顆亮起
    levelBtn.classList.add('level-btn--active');

    // 4. Click level's button, then reset in NEW currentMax
    resetGame();
  });
}

///////////////////////////
// Modal Windows
// 1) open modal window
btnOpenModal.addEventListener('click', function () {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
});

// 2) close modal window
btnCloseModal.addEventListener('click', function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
});

// 3) click overlay and close
overlay.addEventListener('click', function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
});

// 4) hit ESC and close
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    modal.classList.add('hidden');
    overlay.classList.add('hidden');
  }
});

// enter keydown 事件
const guessInput = document.querySelector('.guess');
const checkBtn = document.querySelector('.check');

guessInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    checkBtn.click();
    console.log('Enter');
  }
});

// 遊戲規則邏輯
checkBtn.addEventListener('click', function () {
  const guess = Number(guessInput.value);
  console.log(guess, typeof guess);

  // When there is no input
  if (!guess) {
    // document.querySelector('.message').textContent = '⛔️ No number!';
    displayMessage('⛔️ No number!');

    // When player wins
  } else if (guess === secretNumber) {
    // 1. 成功時的訊息
    displayMessage('MISSION COMPLETE');

    // 2. 成功時的樣式
    messageEl.classList.add('message--success');
    numberEl.classList.add('number--success');

    // 3. 顯示正確的數字
    document.querySelector('.number').textContent = secretNumber;

    // document.querySelector('body').style.backgroundColor = '#60b347';
    // document.querySelector('.number').style.width = '30rem';

    if (score > highscore) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }

    // When guess is wrong
  } else if (guess !== secretNumber) {
    if (score > 1) {
      // document.querySelector('.message').textContent =
      //   guess > secretNumber ? '📈 Too high' : '📉 Too low';

      displayMessage(guess > secretNumber ? '📈 Too high' : '📉 Too low');

      // score = score - 1;
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      // document.querySelector('.message').textContent = '💥 You lose the game!';
      displayMessage('💥 You lose the game!');
      document.querySelector('.score').textContent = 0;
    }
  }
});

// function: 重設遊戲時，回到初始樣子
const resetGame = function () {
  score = 20;
  secretNumber = Math.trunc(Math.random() * currentMax) + 1;

  displayMessage('Awaiting code input...');
  document.querySelector('.score').textContent = score;
  numberEl.textContent = '?';
  numberEl.classList.remove('number--success');
  document.querySelector('.guess').value = '';

  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.number').style.width = '15rem';
};

// Click 'Again', then reset
document.querySelector('.again').addEventListener('click', resetGame);
