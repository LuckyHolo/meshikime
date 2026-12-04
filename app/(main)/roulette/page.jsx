"use client";

import React, { useState, useSyncExternalStore } from "react";
import { mockWishlist } from "@/src/data/mockdata";
import styles from "./roulette.module.css";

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
  const memos = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const [filterType, setFilterType] = useState("all");
  const [isSpinning, setIsSpinning] = useState(false);
  const [displayText, setDisplayText] = useState("ボタンを押してスタート！");
  const [isDecided, setIsDecided] = useState(false);

  const candidates = memos.filter((item) => {
    if (filterType === "all") return true;
    return item.type === filterType;
  });

  const handleFilterChange = (type) => {
    if (isSpinning) return;
    setFilterType(type);
    setIsDecided(false);
    setDisplayText("ボタンを押してスタート！");
  };

  const handleSpin = () => {
    if (isSpinning || candidates.length === 0) return;

    setIsSpinning(true);
    setIsDecided(false);

    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * candidates.length);
      setDisplayText(candidates[randomIndex].targetName);
    }, 80);

    setTimeout(() => {
      clearInterval(interval);
      const finalIndex = Math.floor(Math.random() * candidates.length);
      setDisplayText(candidates[finalIndex].targetName);
      setIsSpinning(false);
      setIsDecided(true);
    }, 1500);
  };

  return (
    <div className={styles.roulette__wrapper}>
      <div className={styles.roulette__title}>
        <h1>今日の食事ルーレット</h1>
        <p>メモした「食べたいもの」や「行きたいお店」から、今日の一食を決定します。</p>
      </div>

      <div className={styles.roulette__main}>
        {/* 1. 抽選対象の切り替えタブ */}
        <section className={styles.filter__group}>
          <button
            type="button"
            onClick={() => handleFilterChange("all")}
            className={`${styles.filter__tab} ${filterType === "all" ? styles.filter__active : ""}`}
          >
            すべて（{memos.length}）
          </button>
          <button
            type="button"
            onClick={() => handleFilterChange("recipe")}
            className={`${styles.filter__tab} ${filterType === "recipe" ? styles.filter__active : ""}`}
          >
            食べたいもの（{memos.filter((m) => m.type === "recipe").length}）
          </button>
          <button
            type="button"
            onClick={() => handleFilterChange("restaurant")}
            className={`${styles.filter__tab} ${filterType === "restaurant" ? styles.filter__active : ""}`}
          >
            行きたいお店（{memos.filter((m) => m.type === "restaurant").length}）
          </button>
        </section>

        {/* 2. ルーレット結果表示・操作エリア */}
        <section className={styles.slot__section}>
          <div className={`${styles.slot__box} ${isDecided ? styles.slot__decided : ""}`}>
            {isDecided && <p className={styles.slot__label}>今日のご飯はこれに決定！</p>}
            <p className={styles.slot__text}>{displayText}</p>
          </div>

          <button
            type="button"
            onClick={handleSpin}
            disabled={isSpinning || candidates.length === 0}
            className={styles.spin__button}
          >
            {isSpinning ? "抽選中..." : isDecided ? "もう一回回す" : "ルーレットを回す"}
          </button>
        </section>

        {/* 3. 抽選対象の候補リスト */}
        <section className={styles.list__section}>
          <h2 className={styles.list__heading}>今回の抽選候補（{candidates.length}件）</h2>
          {candidates.length === 0 ? (
            <p className={styles.list__empty}>
              該当するメモがありません。メモ画面から追加してください！
            </p>
          ) : (
            <ul className={styles.candidate__list}>
              {candidates.map((item) => (
                <li key={item.id} className={styles.candidate__item}>
                  <span className={styles.candidate__badge}>
                    {item.type === "restaurant" ? "お店" : "もの"}
                  </span>
                  <span className={styles.candidate__name}>{item.targetName}</span>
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
