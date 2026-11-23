import js from '@eslint/js';
import { FlatCompat } from '@eslint/eslintrc';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const filename = fileURLToPath(import.meta.url);
const directory = path.dirname(filename);
const compat = new FlatCompat({
    baseDirectory: directory,
    recommendedConfig: js.configs.recommended,
});

export default [
    js.configs.recommended,
    ...compat.extends('airbnb-base'),
    {
        ignores: ['dist/**'],
    },
];
