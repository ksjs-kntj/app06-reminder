
// <button id="permBtn">…通知を有効にするボタン
const permBtnEl = document.getElementById('permBtn');
// <span id="permStatus" class="muted">
const permStatusEl = document.getElementById('permStatus');


/***********************
// フォーム一式の参照を用意
***********************/
const formEl = document.getElementById('form'); // <form>
const msgEl = document.getElementById('msg'); // <input type="text">
const minsEl = document.getElementById('mins'); // <input type="number">
const listEl = document.getElementById('list'); // <ul>


/***********************
// 権限ボタン（任意：ここで事前に許可を取る）
***********************/
// permBtnEl（通知ボタン）がクリックされた時に、この非同期関数を実行するように登録
// (1)async…「この関数の中は非同期処理を使いますよ」 と宣言するキーワード
// (2)await…非同期処理

permBtnEl.addEventListener('click', async () => {
  // 非同期処理の結果を変数 res に代入
  const res = await Notification.requestPermission();

  // "granted" → 許可された
  // "denied" → 拒否された
  // "default" → まだ選ばれていない状態

  // ユーザーが通知を「許可」したかどうかの判定。
  permStatusEl.textContent = (res === 'granted')
    ? '通知は有効です'
    : '権限が必要です。「通知を有効にする」を押してください。';
});


/***********************
// submit を止める＆入力を取り出す
***********************/
formEl.addEventListener('submit', (e) => {
  e.preventDefault();

  // 「msgEl」に入力されたテキストの前後の空白を削除した内容を「text」へ代入
  const text = msgEl.value.trim();
  // minsEl に入力された内容を数値型に変換して mins に代入する
  const mins = Number(minsEl.value);

  // 「text」に入力されていれば後の処理に進む。なければ処理しない。
  if (!text) return;

  // mins が 数字でない または 1未満の数値 なら、その後の処理をしない
  // isFinite…JavaScript に標準で用意されている 数値チェック用の関数。
  if (!Number.isFinite(mins) || mins < 1) return;


  /***********************
  // 許可チェック
  ***********************/
  // ブラウザに備わっている Notification API のプロパティ。
  // !== 'granted'　⇒ 通知が許可されていなければ
  if (Notification.permission !== 'granted') {
    // permStatusEl にメッセージを表示。
    permStatusEl.textContent = '権限が必要です。「通知を有効にする」を押してください。';
    return;
  }


  /***********************
  // ミリ秒に変換＆通知予約
  ***********************/
  //ユーザーが入力した分数を、JavaScriptの時間処理で使えるミリ秒に変換
  const delayMs = mins * 60 * 1000;

  // 現在時刻から delayMs ミリ秒後の日時を fireAt に代入
  const fireAt = new Date(Date.now() + delayMs);

  // 画面の「セット済み」に表示(任意)
  const li = document.createElement('li');
  // 指定された時間に、入力されたメッセージをやることリスト風に表示
  li.textContent = `${fireAt.toLocaleTimeString()} に 「${text}」`;
  // ulの中にliを入れ子で追加
  listEl.appendChild(li);


  /***********************
  // 指定時間後に通知
  ***********************/
  // setTimeout…「指定した時間（ミリ秒）経過後に関数を実行する」仕組み。
  setTimeout(() => {
    // new Notification(...) ⇒API を使って OSやブラウザに「デスクトップ通知」を表示する処理
    // インスタンス（通知オブジェクト）を作成・同時にユーザーの画面に通知
    new Notification(text, {
        body: `${mins}分経ちました！`,
        // icon: 'alarm.png'
    });
    li.textContent += ' ✅';
  }, delayMs);

  // 入力クリア
  msgEl.value = '';

});