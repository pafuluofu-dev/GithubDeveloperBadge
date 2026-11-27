declare module '*.module.sass' {
	const classes: { readonly [className: string]: string };
	export default classes;
}
