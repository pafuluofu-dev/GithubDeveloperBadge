import { Container } from 'components/Container';
import { Header } from 'components/Header';
import { Search } from 'components/Search';
import { UserCard } from 'components/UserCard';

import { mockUserData } from './data';

function App() {
	return (
		<Container>
			<Header />
			<Search
				hasError={false}
				onSubmit={(value) => console.log(value)}
			/>
			<UserCard {...mockUserData} />
		</Container>
	);
}

export default App;
