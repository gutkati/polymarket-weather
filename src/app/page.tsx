import styles from './MainPage.module.scss'

export default function MainPage() {
    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <h1 className={styles.title}>POLIMARKET WEATHER</h1>
                <button className={styles.logout}>Выйти</button>
            </header>

            <main className={styles.main}>
                <div className={styles.containerDate}>
                    <span>08 апреля 2026</span>
                </div>
                <div className={styles.containerGraphics}>
                    <div className={`${styles.btn} ${styles.btnPrev}`}></div>
                    <div className={styles.fieldGraphics}></div>
                    <div className={`${styles.btn} ${styles.btnNext}`}></div>
                </div>
                <div></div>
            </main>
        </div>
    );
}
