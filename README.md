# Seismic Portal Example

## How to run the app

This app was developed on a POSIX system and as such the instructions for running the app are for Mac OS X/Linux.
If you are using windows please follow instructions to install it for that OS

### Install Node and PNPM

1. Install Node.JS

```bash
# Download and install nvm:
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash

# in lieu of restarting the shell
\. "$HOME/.nvm/nvm.sh"

# Download and install Node.js:
nvm install 24

# Verify the Node.js version:
node -v # Should print "v24.11.1".
```

2. Install PNPM

```bash
# installs latest version of pnpm
curl -fsSL https://get.pnpm.io/install.sh | sh -
```

3. Install dependencies

To install dependencies we will be using PNPM which is a better package manager for Node.JS in my honest opinion.
Run the command below from the root of the project directory to do so.

```bash
# install neccessary dependencies
pnpm install
```

### Setup `better-auth`

1. First generate a secret key and copy the output to a `.env` file at the root of the project. Also set the baseURL of the application (localhost if running locally)

```bash
echo "\
BETTER_AUTH_SECRET=$(openssl rand -base64 32)
BETTER_AUTH_URL=http://localhost:3000
" >> .env
```

2. Create sqlite DB file and add the proper structure

This will use the existing migration SQL code under `better-auth_migrations/`

```bash
pnpm dlx @better-auth/cli migrate
```

### Running the application

There are two ways to run the application, in development mode or in production mode.

To run in development mode, simply run:

```bash
# run the application with hot-reload in dev mode
pnpm dev
```

To run in production mode, we need to build the application and then run it:

```bash
# build application (you only need to do this once)
pnpm build
# run in production mode
pnpm start
```

To run unit tests run

```bash
pnpm test
```
