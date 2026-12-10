import React from "react";

function Page() {
  return (
    <div>
      <div>
        <h1>マイページ</h1>
        <p>アカウント情報や食の好みを管理できます。</p>
      </div>

      <div>
        {/* 1. 基本プロフィール */}
        <section>
          <h2>基本情報</h2>
          <p>名前：山田 太郎</p>
          <p>メールアドレス：taro.yamada@example.com</p>
          <p>世帯構成：一人暮らし</p>
        </section>

        {/* 2. 食の好み */}
        <section>
          <h2>食の好み</h2>
          <ul>
            <li>
              ガッツリ <button type="button">削除</button>
            </li>
            <li>
              ラーメン <button type="button">削除</button>
            </li>
            <li>
              辛いもの好き <button type="button">削除</button>
            </li>
          </ul>
          <div>
            <input type="text" placeholder="好みのジャンルを追加" />
            <button type="button">追加</button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Page;
