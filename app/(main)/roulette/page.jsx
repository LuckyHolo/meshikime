import React from "react";

function Page() {
  return (
    <div>
      <div>
        <h1>今日の食事ルーレット</h1>
        <p>メモした「食べたいもの」や「行きたいお店」から、今日の一食を決定します。</p>
      </div>

      <div>
        {/* 1. 抽選対象（「もの」か「お店」か）の切り替え */}
        <section>
          <button type="button">すべて</button>
          <button type="button">食べたいもの</button>
          <button type="button">行きたいお店</button>
        </section>

        {/* 2. ルーレット結果表示・操作エリア */}
        <section>
          <div>
            <p>ボタンを押してスタート！</p>
          </div>
          <button type="button">ルーレットを回す</button>
        </section>

        {/* 3. 抽選対象の候補リスト */}
        <section>
          <h2>今回の抽選候補</h2>
          <ul>
            <li>[お店] 炭火焼肉 たけうち</li>
            <li>[もの] 本格四川風ピリ辛麻婆豆腐</li>
            <li>[お店] GREEN BOWL</li>
          </ul>
        </section>
      </div>
    </div>
  );
}

export default Page;
