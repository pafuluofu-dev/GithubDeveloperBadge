import styles from './Search.module.sass';
import SearchIcon from '../../assets/icon-search.svg?react';
import { useRef } from 'react';
import { Button } from 'components/Button';

interface SearchProps {
	hasError: boolean;
	onSubmit: (value: string) => void;
}

export const Search = ({ hasError, onSubmit }: SearchProps) => {
	const searchRef = useRef<HTMLFormElement | null>(null);

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		const formData = new FormData(e.currentTarget);
		const username = formData.get('username');

		if (typeof username === 'string') {
			onSubmit(username);
			searchRef.current?.reset();
		}
	};

	return (
		<form
			onSubmit={handleSubmit}
			ref={searchRef}
			autoComplete='off'>
			<div className={styles.search}>
				<label
					htmlFor='search'
					className={styles['search__label']}>
					<SearchIcon />
				</label>
				<input
					type='text'
					className={styles['search__input']}
					id='search'
					name='username'
					placeholder='Search GitHub username...'
				/>
				{hasError && (
					<span className={styles['search__error']}>No results</span>
				)}
				<Button className={styles['search__button']}>Search</Button>
			</div>
		</form>
	);
};
