import styles from './Header.module.sass';
import { ThemeSwitcher } from '../ThemeSwitcher/ThemeSwitcher';

export const Header = () => (
	<div className={styles.header}>
		<div className={styles['header__logo']}>Github developer badge</div>
		<ThemeSwitcher />
	</div>
);
