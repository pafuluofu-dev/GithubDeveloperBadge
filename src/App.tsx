import { Container } from 'components/Container';
import { Header } from 'components/Header';
import { Search } from 'components/Search';

function App() {
	return (
		<Container>
			<Header />
			<Search
				hasError={false}
				onSubmit={(value) => console.log(value)}
			/>
		</Container>
	);
}

export default App;
