import { LocalGithubUser } from 'types';
import styles from './UserTitle.module.sass';

interface UserTitleProps extends Pick<
	LocalGithubUser,
	'name' | 'login' | 'created'
> {}

const localeDate = new Intl.DateTimeFormat('en-GB', {
	day: 'numeric',
	month: 'short',
	year: 'numeric',
});

export const UserTitle = ({ name, login, created }: UserTitleProps) => {
	const joinedDate = localeDate.format(new Date(created));
	return (
		<div className={styles['user-title']}>
			<h2 className={styles['user-title__name']}>{name}</h2>
			<h3 className={styles['user-title__login']}>{login}</h3>
			<span className={styles['user-title__joined']}>{joinedDate}</span>
		</div>
	);
};
