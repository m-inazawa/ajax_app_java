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
    XHR.responseType = "json";
    XHR.send(formData);
  });
};
window.addEventListener('load', post);