"use client";

import React, { useState, useSyncExternalStore } from "react";
import { mockWishlist } from "@/src/data/mockdata";

const STORAGE_KEY = "meshitaku-wishlist";
const STORAGE_EVENT = "meshitaku-wishlist-change";

const subscribe = (callback) => {
  window.addEventListener(STORAGE_EVENT, callback);
  return () => window.removeEventListener(STORAGE_EVENT, callback);
};

let cachedRaw = null;
let cachedSnapshot = mockWishlist;

const getSnapshot = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return mockWishlist;
  if (raw === cachedRaw) return cachedSnapshot;
  try {
    cachedRaw = raw;
    cachedSnapshot = JSON.parse(raw);
    return cachedSnapshot;
  } catch {
    return mockWishlist;
  }
};

const getServerSnapshot = () => mockWishlist;

function Page() {
  // メモ一覧をリアルタイム取得
  const memos = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // 絞り込み状態（"all" | "recipe"（もの） | "restaurant"（お店））
  const [filterType, setFilterType] = useState("all");
  // 抽選中かどうか
  const [isSpinning, setIsSpinning] = useState(false);
  // ルーレットに表示中の文字
  const [displayText, setDisplayText] = useState("ボタンを押してスタート！");
  // 最終的に決まったかどうか
  const [isDecided, setIsDecided] = useState(false);

  // 選んだタブに合わせて候補を絞り込む
  const candidates = memos.filter((item) => {
    if (filterType === "all") return true;
    return item.type === filterType;
  });

  // タブ切り替え時の処理
  const handleFilterChange = (type) => {
    if (isSpinning) return;
    setFilterType(type);
    setIsDecided(false);
    setDisplayText("ボタンを押してスタート！");
  };

  // ルーレットを回す処理
  const handleSpin = () => {
    if (isSpinning || candidates.length === 0) return;

    setIsSpinning(true);
    setIsDecided(false);

    // 0.08秒ごとに候補をランダム表示してドラムロール演出
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * candidates.length);
      setDisplayText(candidates[randomIndex].targetName);
    }, 80);

    // 1.5秒後に停止して最終決定
    setTimeout(() => {
      clearInterval(interval);
      const finalIndex = Math.floor(Math.random() * candidates.length);
      setDisplayText(candidates[finalIndex].targetName);
      setIsSpinning(false);
      setIsDecided(true);
    }, 1500);
  };

  return (
    <div>
      <div>
        <h1>今日の食事ルーレット</h1>
        <p>メモした「食べたいもの」や「行きたいお店」から、今日の一食を決定します。</p>
      </div>

      <div>
        {/* 1. 抽選対象の切り替え */}
        <section>
          <button type="button" onClick={() => handleFilterChange("all")}>
            すべて（{memos.length}）
          </button>
          <button type="button" onClick={() => handleFilterChange("recipe")}>
            食べたいもの（{memos.filter((m) => m.type === "recipe").length}）
          </button>
          <button type="button" onClick={() => handleFilterChange("restaurant")}>
            行きたいお店（{memos.filter((m) => m.type === "restaurant").length}）
          </button>
        </section>

        {/* 2. ルーレット結果表示・操作エリア */}
        <section>
          <div>
            {isDecided && <p>🎉 今日のご飯はこれに決定！</p>}
            <p>{displayText}</p>
          </div>
          <button
            type="button"
            onClick={handleSpin}
            disabled={isSpinning || candidates.length === 0}
          >
            {isSpinning ? "抽選中..." : "ルーレットを回す"}
          </button>
        </section>

        {/* 3. 抽選対象の候補リスト */}
        <section>
          <h2>今回の抽選候補（{candidates.length}件）</h2>
          {candidates.length === 0 ? (
            <p>該当するメモがありません。メモ画面から追加してください！</p>
          ) : (
            <ul>
              {candidates.map((item) => (
                <li key={item.id}>
                  [{item.type === "restaurant" ? "お店" : "もの"}] {item.targetName}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

export default Page;
