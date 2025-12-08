const buildHTML = (XHR) => {
  const item = XHR.response;
  const html = `
    <div class="post">
      <div class="post-date">
        投稿日時：${item.createdAt}
      </div>
      <div class="post-content">
        ${item.content}
      </div>
    </div>`;
  return html;
};

function post (){
  const submit = document.getElementById("submit");
  submit.addEventListener("click", (e) => {
    e.preventDefault();
    //eはイベントオブジェクトといい、イベント発生時の情報を持ったオブジェクト
    // 今回だと、「投稿ボタンをクリックした」という情報を持ったオブジェクト
    const form = document.getElementById("form");
    const formData = new FormData(form);//フォームに入力された値を取得できるオブジェクト
    const XHR = new XMLHttpRequest();//XMLHttpRequestとは、JavaScriptを用いてサーバーとHTTP通信を行うときに利用するオブジェクト
    XHR.open("POST", "/posts", true);
    // XHR.open("POST", "/post", true);ルーティングが間違っていると、404が表示される。
    XHR.responseType = "json";
    XHR.send(formData);
    XHR.onload = () => {
      if (XHR.status != 200) {
        alert(`Error ${XHR.status}: ${XHR.response.error}`);
        return null;
      };
      const list = document.getElementById("list");
      const formText = document.getElementById("content");
      console.log(formText.value);
      const item = XHR.response;
      const html = `
        <div class="post">
          <div class="post-date">
            投稿日時：${item.createdAt}
          </div>
          <div class="post-content">
            ${item.content}
          </div>
        </div>`;
      list.insertAdjacentHTML("afterend", buildHTML(XHR));
      formText.value = "";
    };
  });
};
window.addEventListener('load', post);