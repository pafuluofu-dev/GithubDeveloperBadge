import styles from './UserStatItem.module.sass';

interface UserStatItemProps {
	title: string;
	value: number;
}

export const UserStatItem = ({ title, value }: UserStatItemProps) => (
	<div className={styles.info}>
		<div className={styles.infoTitle}>{title}</div>
		<div className={styles.infoNumber}>{value}</div>
	</div>
);
