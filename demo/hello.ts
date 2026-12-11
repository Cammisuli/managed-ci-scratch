const pkg = await Bun.file('package.json').json();
const message: string = `Hello from Bun ${Bun.version}, running TypeScript in ${pkg.name}`;
console.log(message);
