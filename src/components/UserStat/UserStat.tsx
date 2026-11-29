import { UserStatItem } from 'components/UserStatItem';
import { LocalGithubUser } from 'types';
import styles from './UserStat.module.sass';

export interface UserStatProps extends Pick<
	LocalGithubUser,
	'repos' | 'followers' | 'following'
> {}

export const UserStat = ({ repos, followers, following }: UserStatProps) => (
	<div className={styles['user-stat']}>
		<UserStatItem
			title='Repositories'
			value={repos}
		/>
		<UserStatItem
			title='Following'
			value={following}
		/>

		<UserStatItem
			title='Followers'
			value={followers}
		/>
	</div>
);
