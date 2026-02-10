# `env-bytes`

🔎 Environment variables exposed as `Uint8Array`s

## Installation

You can install this package from [npm](https://www.npmjs.com/package/@jcbhmr/env-bytes) using your favorite npm package manager.

```sh
npm install @jcbhmr/env-bytes
```

## Usage

```js
import * as envBytes from '@jcbhmr/env-bytes';

envBytes.get() // getenv()
envBytes.set() // setenv()
envBytes.delete() // unsetenv()
envBytes.entries() // parse environ block
```

📚 See the [API documentation](#TODO) for more details.

## Development

This package uses [NAPI-RS](https://napi.rs/) to build a `.node` native addon for Node.js.
