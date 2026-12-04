import Link from "next/link";
import styles from "./AppFooter.module.css";

function AppFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer__inner}>
        <div className={styles.footer__brand}>
          <span className={styles.footer__logo}>meshitaku</span>
          <p className={styles.footer__copy}>
            © 2026 meshitaku. All rights reserved.
          </p>
        </div>

        <nav className={styles.footer__nav} aria-label="フッターナビゲーション">
          <Link href="/memo" className={styles.footer__link}>
            食べたいものメモ
          </Link>
          <Link href="/roulette" className={styles.footer__link}>
            ルーレット
          </Link>
          <Link href="/mypage" className={styles.footer__link}>
            マイページ
          </Link>
        </nav>
      </div>
    </footer>
  );
}

export default AppFooter;
