import styles from './UserCard.module.sass';

interface UserCardProps {}

export const UserCard = ({}: UserCardProps) => (
	<div className={styles.userCard}></div>
);
