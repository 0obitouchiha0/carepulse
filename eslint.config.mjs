import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';
import { defineConfig } from 'eslint/config';
import importPlugin from 'eslint-plugin-import';
import prettierPlugin from 'eslint-plugin-prettier';
import pluginReact from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import tsdocPlugin from 'eslint-plugin-tsdoc';
import unusedImportsPlugin from 'eslint-plugin-unused-imports';
import globals from 'globals';
import tseslint, { parser } from 'typescript-eslint';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
	baseDirectory: __dirname,
});

export default defineConfig([
	...compat.extends('next/core-web-vitals', 'next/typescript'),
	{
		files: ['next-env.d.ts', '**/*.ts', '**/*.tsx', '.next/types/**/*.ts'],
		languageOptions: {
			globals: globals.browser,
			parser,
			parserOptions: {
				browser: true,
				es2021: true,
				project: './tsconfig.json',
				tsconfigRootDir: './',
				sourceType: 'module',
				ecmaFeatures: {
					jsx: true,
				},
			},
		},
	},
	tseslint.configs.recommended,
	pluginReact.configs.flat.recommended,
	{
		ignores: ['node_modules/', './eslint.config.mjs'],
		plugins: {
			import: importPlugin,
			'react-hooks': reactHooksPlugin,
			tsdoc: tsdocPlugin,
			'unused-imports': unusedImportsPlugin,
			prettier: prettierPlugin,
		},

		settings: {
			'import/extensions': [
				'.js',
				'.jsx',
				'.ts',
				'.tsx',
			],
			'import/parsers': {
				'@typescript-eslint/parser': [
					'.ts',
					'.tsx',
				],
			},
			'import/resolver': {
				node: {
					extensions: [
						'.js',
						'.jsx',
						'.ts',
						'.tsx',
					],
					moduleDirectory: [
						'node_modules',
						'src/',
					],
				},
				typescript: {
					alwaysTryTypes: true,
				},
			},
		},
		rules: {
			'react/require-default-props': 'off',
			'react/jsx-filename-extension': 'off',
			'import/prefer-default-export': 'off',
			'import/named': 'off',
			'import/extensions': 'off',
			'import/no-cycle': 'off',
			'semi': ['error', 'always', { 'omitLastInOneLineBlock': true }],
			'indent': ['error', 'tab', {
				'SwitchCase': 1,
				'VariableDeclarator': 1,
				'outerIIFEBody': 1,
				'MemberExpression': 1,
				'FunctionDeclaration': { 'parameters': 1, 'body': 1 },
				'FunctionExpression': { 'parameters': 1, 'body': 1 },
				'CallExpression': { 'arguments': 1 },
				'ArrayExpression': 1,
				'ObjectExpression': 1,
				'ImportDeclaration': 1,
				'flatTernaryExpressions': false,
				'ignoreComments': false,
				'ignoredNodes': ['TemplateLiteral *']
			}],
			'no-tabs': 'off',
			/** Одинарные кавычки в jsx */
			'jsx-quotes': [
				2,
				'prefer-single',
			],
			/** Добавление скобок к условиям */
			curly: [
				'error',
				'all',
			],
			'spaced-comment': [
				'off',
			],
			'no-shadow': 'off',
			'react/jsx-props-no-spreading': 'off',
			'@typescript-eslint/no-shadow': 'warn',
			'@typescript-eslint/no-require-imports': 'off',
			'react-hooks/exhaustive-deps': 'warn',
			/** Написание индексов в массиве, по дефолту включено - иногда мешает */
			'react/no-array-index-key': 'off',
			/** Проверка на то, что: 1. Key представлен в итерируемых массивах; 2. В <></> фрагментах представлен ключ (в итерации); 3. Key стоит ДО {...props} spread пропсов, чтобы избежать createElement фоллбека; 4. Нет дубликатов key */
			'react/jsx-key': [
				'error',
				{
					checkFragmentShorthand: true,
					checkKeyMustBeforeSpread: true,
					warnOnDuplicates: true,
				},
			],
			'react/react-in-jsx-scope': 'off',
			/** Написание компонентов в виде стрелочных функций */
			'react/function-component-definition': 'error',
			/** Максимум одна пустая строка */
			'no-multiple-empty-lines': [
				'error',
				{
					max: 1,
				},
			],
			/** Правильные tsdoc комментарии */
			'tsdoc/syntax': 'warn',
			/** Автоматический порядок импортов с пустой строкой между группами */
			'import/order': [
				'off',
				{
					groups: [
						'builtin',
						'external',
						'internal',
						'parent',
						'sibling',
						'index',
					],
					pathGroups: [
						{
							pattern: 'react',
							group: 'external',
							position: 'before',
						},
						{
							pattern: '@omega/**',
							group: 'external',
							position: 'after',
						},
						{
							pattern: 'pages/**',
							group: 'internal',
							position: 'before',
						},
						{
							pattern: 'components/**',
							group: 'internal',
							position: 'before',
						},
						{
							pattern: 'widgets/**',
							group: 'internal',
							position: 'before',
						},
						{
							pattern: 'features/**',
							group: 'internal',
							position: 'before',
						},
						{
							pattern: 'entities/**',
							group: 'internal',
							position: 'before',
						},
						{
							pattern: 'shared/**',
							group: 'internal',
							position: 'before',
						},
						{
							pattern: 'hooks/**',
							group: 'internal',
							position: 'before',
						},
						{
							pattern: 'components/**',
							group: 'internal',
							position: 'before',
						},
						{
							pattern: 'config/**',
							group: 'internal',
							position: 'before',
						},
						// костыль, чтоб сначала были импорты ../parent, потом ../../parent, потом ../../../parent
						{
							pattern: '../../**',
							group: 'parent',
							position: 'after',
						},
						{
							pattern: '../../../**',
							group: 'parent',
							position: 'after',
						},
					],
					pathGroupsExcludedImportTypes: [
						'builtin',
					],
					'newlines-between': 'always',
					alphabetize: {
						order: 'asc',
						caseInsensitive: false,
					},
					warnOnUnassignedImports: true,
				},
			],
			//  удаление неиспользуемых переменных
			'no-unused-vars': 'off',
			// or "@typescript-eslint/no-unused-vars": "off",
			'unused-imports/no-unused-imports': 'error',
			'unused-imports/no-unused-vars': [
				'warn',
				{
					vars: 'all',
					varsIgnorePattern: '^_',
					args: 'after-used',
					argsIgnorePattern: '^_',
				},
			],
			'max-lines': [
				'warn',
				400,
			],
			'max-params': [
				'warn',
				5,
			],
			'react/prop-types': 0,
			/** Одинарные кавычки */
			quotes: [
				'error',
				'single',
			],
			/** Можно явно указывать, что параметр существует и он !null/undefined */
			'@typescript-eslint/no-non-null-assertion': 'off',
		},
	},
]);