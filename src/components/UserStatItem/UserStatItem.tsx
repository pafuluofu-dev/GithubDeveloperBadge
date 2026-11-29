import styles from './UserStatItem.module.sass';

interface UserStatItemProps {
	title: string;
	value: number;
}

export const UserStatItem = ({ title, value }: UserStatItemProps) => (
	<div className={styles['user-stat-item']}>
		<div className={styles['user-stat-item__title']}>{title}</div>
		<div className={styles['user-stat-item__number']}>{value}</div>
	</div>
);
