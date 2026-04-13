import type {Metadata} from "next";
import '@/styles/globals.scss';
import styles from './Layout.module.scss'


export const metadata: Metadata = {
    title: "Фото архив молодежи Ижевска",
    description: "Сайт с архивными фотографиями молодежи Ижевска 2000-2011гг",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="ru">
        <body>
            <div className={styles.body}>
                <div className={styles.imgBg}></div>
                {children}
            </div>
        </body>
        </html>
    );
}