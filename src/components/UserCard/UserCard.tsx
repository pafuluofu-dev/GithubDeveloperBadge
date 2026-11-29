import { UserStat } from 'components/UserStat';
import styles from './UserCard.module.sass';
import { LocalGithubUser } from 'types';
import { UserTitle } from 'components/UserTitle';
import { UserInfo } from 'components/UserInfo';

interface UserCardProps extends LocalGithubUser {}

export const UserCard = (props: UserCardProps) => (
	<div className={styles['user-card']}>
		<img
			src={props.avatar}
			alt={props.login}
			className={styles['user-card__avatar']}
		/>
		<UserTitle
			created={props.created}
			login={props.login}
			name={props.name}
		/>
		<p
			className={`${styles['user-card__bio']}${props.bio ? '' : ` ${styles['user-card__bio--empty']}`}`}>
			{props.bio || 'This profile has no bio'}
		</p>
		<UserStat
			repos={props.repos}
			followers={props.followers}
			following={props.following}
		/>
		<UserInfo
			blog={props.blog}
			company={props.company}
			location={props.location}
			twitter={props.twitter}
		/>
	</div>
);
