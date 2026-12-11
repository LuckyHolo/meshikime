"use client";

import React, { useState, useSyncExternalStore } from "react";
import { mockUsers } from "@/src/data/mockdata";
import styles from "./mypage.module.css";

const STORAGE_KEY = "meshitaku-user-prefs";
const STORAGE_EVENT = "meshitaku-user-prefs-change";

// 初期ユーザー（山田 太郎）のデータ
const defaultUser = mockUsers[0];
const defaultPrefs = defaultUser.preferences;

const subscribe = (callback) => {
  window.addEventListener(STORAGE_EVENT, callback);
  return () => window.removeEventListener(STORAGE_EVENT, callback);
};

let cachedRaw = null;
let cachedSnapshot = defaultPrefs;

const getSnapshot = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return defaultPrefs;
  if (raw === cachedRaw) return cachedSnapshot;
  try {
    cachedRaw = raw;
    cachedSnapshot = JSON.parse(raw);
    return cachedSnapshot;
  } catch {
    return defaultPrefs;
  }
};

const getServerSnapshot = () => defaultPrefs;

function Page() {
  const [text, setText] = useState("");
  const preferences = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  // 食の好みを追加する処理（重複チェック付き）
  const handleAddPref = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    if (preferences.includes(trimmed)) {
      setText("");
      return;
    }

    const updated = [...preferences, trimmed];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event(STORAGE_EVENT));
    setText("");
  };

  // 食の好みを削除する処理
  const handleDeletePref = (target) => {
    const updated = preferences.filter((pref) => pref !== target);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event(STORAGE_EVENT));
  };

  return (
    <div className={styles.mypage__wrapper}>
      <div className={styles.mypage__title}>
        <h1>マイページ</h1>
        <p>アカウント情報や食の好みを管理できます。</p>
      </div>

      <div className={styles.mypage__main}>
        {/* 1. 基本プロフィール（mockUsers[0] から表示） */}
        <section className={styles.profile__section}>
          <h2 className={styles.section__heading}>基本情報</h2>
          <dl className={styles.profile__list}>
            <div className={styles.profile__row}>
              <dt className={styles.profile__label}>名前</dt>
              <dd className={styles.profile__value}>{defaultUser.name}</dd>
            </div>
            <div className={styles.profile__row}>
              <dt className={styles.profile__label}>メールアドレス</dt>
              <dd className={styles.profile__value}>{defaultUser.email}</dd>
            </div>
            <div className={styles.profile__row}>
              <dt className={styles.profile__label}>世帯構成</dt>
              <dd className={styles.profile__value}>{defaultUser.familySize}</dd>
            </div>
          </dl>
        </section>

        {/* 2. 食の好み（追加・削除・自動保存） */}
        <section className={styles.pref__section}>
          <h2 className={styles.section__heading}>
            食の好み（{preferences.length}件）
          </h2>

          {preferences.length === 0 ? (
            <p style={{ fontSize: "14px", color: "#666", marginBottom: "16px" }}>
              登録されている好みはありません。下の入力欄から追加できます。
            </p>
          ) : (
            <ul className={styles.pref__list}>
              {preferences.map((pref) => (
                <li key={pref} className={styles.pref__item}>
                  <span>{pref}</span>
                  <button
                    type="button"
                    onClick={() => handleDeletePref(pref)}
                    className={styles.pref__delete}
                  >
                    削除
                  </button>
                </li>
              ))}
            </ul>
          )}

          <form onSubmit={handleAddPref} className={styles.pref__form}>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="好みのジャンルを追加（例：和食、辛いもの）"
              className={styles.form__text}
            />
            <button type="submit" className={styles.form__button}>
              追加
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}

export default Page;
