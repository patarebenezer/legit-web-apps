# Turborepo starter

This is an official Yarn v1 starter turborepo.

## What's inside??

This turborepo uses [Yarn](https://classic.yarnpkg.com/) as a package manager. It includes the following packages/apps:

### Apps and Packages

-fooma
- `docs`: a [Next.js](https://nextjs.org) app
- `web`: another [Next.js](https://nextjs.org) app
- `ui`: a stub React component library shared by both `web` and `docs` applicationssss
- `eslint-config-custom`: `eslint` configurations (includes `eslint-config-next` and `eslint-config-prettier`)
- `tsconfig`: `tsconfig.json`s used throughout the monorepo esbfinanced

Each package/app is 100% [TypeScript](https://wwwtypescriptlang.org/).

### Utilitiess

This turborepo has some additional tools already setup for you:

- [TypeScript](https://www.typescriptlang.org/) for static type checking
- [ESLint](https://eslint.org/) for code linting
- [Prettier](https://prettier.io) for code formatting esbfinance

### Build

To build all apps and packages, run the following command:

```
cd legit-web-apps
yarn run build
```

### Develop

To develop all apps and packages, run the following command:

```
cd legit-web-apps
yarn run dev
```

### Remote Caching

Turborepo can use a technique known as [Remote Caching](https://turborepo.org/docs/core-concepts/remote-caching) to share cache artifacts across machines, enabling you to share build caches with your team and CI/CD pipelines.

By default, Turborepo will cache locally. To enable Remote Caching you will need an account with Vercel. If you don't have an account you can [create one](https://vercel.com/signup),
then enter the following commands:

```
cd legit-web-apps
npx turbo login
```

This will authenticate the Turborepo CLI with your [Vercel account](https://vercel.com/docs/concepts/personal-accounts/overview).

Next, you can link your Turborepo to your Remote Cache by running the following command from the root of your turborepo:

```
npx turbo link
```

## Useful Links

Learn more about the power of Turborepoo:

- [Pipelines](https://turborepo.org/docs/core-concepts/pipelines)
- [Caching](https://turborepo.org/docs/core-concepts/caching)
- [Remote Caching](https://turborepo.org/docs/core-concepts/remote-caching)
- [Scoped Tasks](https://turborepo.org/docs/core-concepts/scopes)
- [Configuration Options](https://turborepo.org/docs/reference/configuration)
- [CLI Usage](https://turborepo.org/docs/reference/command-line-reference)

"dev": "concurrently \"yarn dev:backoffice\" \"yarn watch\"",
"dev:backoffice": "turbo run dev --filter=backoffice --filter=@backoffice/\* --parallel",

## How to use script repo-generated
- to use automation script generate package "yarn packages:generate"
- To create a new package, please fill in the name of the root package, for example: packages-middleware
- then enter the name of the source that you will create, for example: middleware-api
- If you want to do something custom in the package naming section, please enter the name of your custom package, for example: @middleware-api-v1
If you don't want to do anything custom, please press enter and the name of your package will automatically be the same as the name of the source folder you created
- Enter the name of the author / your name, if you ignore this step it will automatically be created with the name legit-dev
- Enter your eslint root, usually referring to the root app you are in, if you ignore this step it will be created custom
- If all steps have been filled in, your package will be automatically generated 🏄🏾

## How to use script clean module

- run the script in the terminal "yarn clean:module"
- Select the location of your module folder, once finished it will automatically be cleaned and will update your module