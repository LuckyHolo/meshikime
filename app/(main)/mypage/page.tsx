import React from "react";
import styles from "./mypage.module.css";

function Page() {
  return (
    <div className={styles.mypage__wrapper}>
      <div className={styles.mypage__title}>
        <h1>マイページ</h1>
        <p>アカウント情報や食の好みを管理できます。</p>
      </div>

      <div className={styles.mypage__main}>
        {/* 1. 基本プロフィール */}
        <section className={styles.profile__section}>
          <h2 className={styles.section__heading}>基本情報</h2>
          <dl className={styles.profile__list}>
            <div className={styles.profile__row}>
              <dt className={styles.profile__label}>名前</dt>
              <dd className={styles.profile__value}>山田 太郎</dd>
            </div>
            <div className={styles.profile__row}>
              <dt className={styles.profile__label}>メールアドレス</dt>
              <dd className={styles.profile__value}>taro.yamada@example.com</dd>
            </div>
            <div className={styles.profile__row}>
              <dt className={styles.profile__label}>世帯構成</dt>
              <dd className={styles.profile__value}>一人暮らし</dd>
            </div>
          </dl>
        </section>

        {/* 2. 食の好み */}
        <section className={styles.pref__section}>
          <h2 className={styles.section__heading}>食の好み</h2>
          <ul className={styles.pref__list}>
            <li className={styles.pref__item}>
              <span>ガッツリ</span>
              <button type="button" className={styles.pref__delete}>
                削除
              </button>
            </li>
            <li className={styles.pref__item}>
              <span>ラーメン</span>
              <button type="button" className={styles.pref__delete}>
                削除
              </button>
            </li>
            <li className={styles.pref__item}>
              <span>辛いもの好き</span>
              <button type="button" className={styles.pref__delete}>
                削除
              </button>
            </li>
          </ul>

          <div className={styles.pref__form}>
            <input
              type="text"
              placeholder="好みのジャンルを追加（例：和食、辛いもの）"
              className={styles.form__text}
            />
            <button type="button" className={styles.form__button}>
              追加
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Page;
