import { Container } from 'components/Container';
import { Header } from 'components/Header';
import { Search } from 'components/Search';
import { UserCard } from 'components/UserCard';

import { mockUserData } from './data';
import { useState } from 'react';
import { GithubError, LocalGithubUser } from 'types';
import { isGithubUser } from 'utils/typeguards';
import { extractLocalUser } from 'utils/extract-local-user';

const BASE_URL = 'https://api.github.com/users/';

function App() {
	const [user, setUser] = useState<LocalGithubUser | null>(mockUserData);

	const fetchUser = async (username: string) => {
		try {
			const response = await fetch(`${BASE_URL}${username}`);
			if (!response.ok) {
				throw new Error('User not found');
			}
			const user = (await response.json()) as LocalGithubUser | GithubError;

			if (isGithubUser(user)) {
				setUser(extractLocalUser(user));
			} else {
				setUser(null);
			}
		} catch (error) {
			console.error(error);
			setUser(null);
		}
	};

	return (
		<Container>
			<Header />
			<Search
				hasError={!user}
				onSubmit={(username) => void fetchUser(username)}
			/>
			{user && <UserCard {...user} />}
		</Container>
	);
}

export default App;
