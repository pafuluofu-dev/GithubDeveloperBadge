import { LocalGithubUser } from 'types';
import styles from './UserStat.module.sass';

interface UserStatProps extends Pick<
	LocalGithubUser,
	'repos' | 'followers' | 'following'
> {}

export const UserStat = ({ repos, followers, following }: UserStatProps) => (
	<div className={styles.userStat}>
		<div className={styles.info}></div>
	</div>
);
