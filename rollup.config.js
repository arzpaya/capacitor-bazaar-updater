import resolve from '@rollup/plugin-node-resolve';
import typescript from '@rollup/plugin-typescript';

const banner = `/*! Capacitor: https://capacitorjs.com/ - MIT License */`;

export default [
    {
        input: 'src/index.ts',
        output: [
            {
                file: 'dist/plugin.cjs.js',
                format: 'cjs',
                sourcemap: true,
                banner,
            },
            {
                file: 'dist/plugin.js',
                format: 'es',
                sourcemap: true,
                banner,
            },
        ],
        plugins: [
            resolve({
                browser: true,
            }),
            typescript(),
        ],
        external: ['@capacitor/core'],
    },
];
