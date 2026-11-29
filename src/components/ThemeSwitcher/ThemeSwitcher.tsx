import styles from './ThemeSwitcher.module.sass';
import SunIcon from '../../assets/icon-sun.svg?react';
import MoonIcon from '../../assets/icon-moon.svg?react';
import { useEffect, useState } from 'react';

export const ThemeSwitcher = () => {
	const [isDark, setDark] = useState(false);
	const themeText = isDark ? 'Dark' : 'Light';
	const ThemeIcon = isDark ? MoonIcon : SunIcon;

	useEffect(() => {
		document.body.setAttribute('data-theme', isDark ? 'dark' : 'light');
	}, [isDark]);

	return (
		<div
			className={styles['theme-switcher']}
			onClick={() => setDark(!isDark)}>
			<span className={styles['theme-switcher__label']}>{themeText}</span>
			<ThemeIcon className={styles['theme-switcher__icon']} />
		</div>
	);
};
