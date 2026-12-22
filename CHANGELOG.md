# Changelog

## 0.37.7

- Add `delivered_quantity` to bulk purchase status responses. The count includes accounts that were later refunded.

## 0.37.6

- Update development dependencies and the TypeScript build configuration.

## 0.37.5

- Return a readable binary response from bulk archive downloads.

## 0.37.4

- Add the optional purchase-list filter `include=code_request` and type the current code request in purchase responses.
- Add shop name and default language to code-page models. Older responses can still omit either field.

## 0.37.3

- Clarify the Unix epoch in the public OpenAPI description of the service time response.

## 0.37.0 (2026-07-18)

Full Changelog: [v0.36.2...v0.37.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.36.2...v0.37.0)

### Features

* **stlc:** configurable CI runner and private-production-repo support in workflow templates ([bda0277](https://github.com/cameo6/gmt-typescript-sdk/commit/bda027768a3ba889015a0b50010aae4296135939))

## 0.36.2 (2026-07-11)

Full Changelog: [v0.36.1...v0.36.2](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.36.1...v0.36.2)

### Bug Fixes

* **ci:** bump @arethetypeswrong/cli to ^0.18.0 and run CI workflows on Node 24 ([334a7f0](https://github.com/cameo6/gmt-typescript-sdk/commit/334a7f0b8546479a87c9ffda5a2d5f7b8daabf11))

## 0.36.1 (2026-06-17)

Full Changelog: [v0.36.0...v0.36.1](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.36.0...v0.36.1)

### Bug Fixes

* **client:** send content-type header for requests with an omitted optional body ([fd95f88](https://github.com/cameo6/gmt-typescript-sdk/commit/fd95f885380ae8708f27398f7a81f9c6ca574a63))

## 0.36.0 (2026-05-21)

Full Changelog: [v0.35.0...v0.36.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.35.0...v0.36.0)

### Features

* **api:** api update ([e5b4d50](https://github.com/cameo6/gmt-typescript-sdk/commit/e5b4d5084c11415d7c8bb10acf0835d12d4c2561))

## 0.35.0 (2026-05-20)

Full Changelog: [v0.34.1...v0.35.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.34.1...v0.35.0)

### Features

* **api:** api update ([f0667a8](https://github.com/cameo6/gmt-typescript-sdk/commit/f0667a84f002d24dc63b6da0b0a793ec42453abb))

## 0.34.1 (2026-05-19)

Full Changelog: [v0.34.0...v0.34.1](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.34.0...v0.34.1)

### Bug Fixes

* fix nullable total pages accessor ([d5d078f](https://github.com/cameo6/gmt-typescript-sdk/commit/d5d078fb5c5fcfff1c4d91495914d6a3da28c6ff))
* **typescript:** upgrade tsc-multi so that it works with Node 26 ([75f503f](https://github.com/cameo6/gmt-typescript-sdk/commit/75f503f9f3116405f45b5b5ab03dd269d3cdabc4))


### Chores

* **tests:** remove redundant File import ([51774b0](https://github.com/cameo6/gmt-typescript-sdk/commit/51774b0a4e478b9cc82a624e17c78680dc93a325))

## 0.34.0 (2026-05-08)

Full Changelog: [v0.33.1...v0.34.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.33.1...v0.34.0)

### Features

* **api:** api update ([99cdd6e](https://github.com/cameo6/gmt-typescript-sdk/commit/99cdd6ee9648cd9013d7d90c7484c71f458de381))


### Chores

* redact api-key headers in debug logs ([8250bb0](https://github.com/cameo6/gmt-typescript-sdk/commit/8250bb0dcf40a34cd5eee333398de10ab7d96785))

## 0.33.1 (2026-05-07)

Full Changelog: [v0.33.0...v0.33.1](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.33.0...v0.33.1)

### Chores

* update SDK settings ([ebed860](https://github.com/cameo6/gmt-typescript-sdk/commit/ebed8604976c05955ca3f777dd7c8aa63aa6bf80))

## 0.33.0 (2026-05-07)

Full Changelog: [v0.32.0...v0.33.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.32.0...v0.33.0)

### Features

* **api:** add pagination ([7f94a48](https://github.com/cameo6/gmt-typescript-sdk/commit/7f94a48336b49645a4da3540f8e4b3db043c7ffe))
* **api:** add refund repository ([4a788f6](https://github.com/cameo6/gmt-typescript-sdk/commit/4a788f65157660d8d14a30f58bd08bcc8d09e3fd))
* **api:** add telegram ([70a6049](https://github.com/cameo6/gmt-typescript-sdk/commit/70a6049c1d1ece8c5d798ec39bdfb5cf506e46b0))
* **api:** add webhooks endpoint ([a9c99e4](https://github.com/cameo6/gmt-typescript-sdk/commit/a9c99e40dd84d12858161f2a55442b236979d0b9))
* **api:** api update ([0df38a2](https://github.com/cameo6/gmt-typescript-sdk/commit/0df38a207f392344ec66a0f0a414e8255ef125cd))
* **api:** api update ([ac51397](https://github.com/cameo6/gmt-typescript-sdk/commit/ac51397051c44e9dc5a794533b87ae02a9977aec))
* **api:** api update ([4c4005b](https://github.com/cameo6/gmt-typescript-sdk/commit/4c4005bbb250e45619c99a8b824d51297281f91a))
* **api:** api update ([9f86f0b](https://github.com/cameo6/gmt-typescript-sdk/commit/9f86f0b368d02b73fa53a7b0d0e83284dd789fa7))
* **api:** api update ([0052e2f](https://github.com/cameo6/gmt-typescript-sdk/commit/0052e2ff9cc0a9197af54a26cb9e45e6644ee0ed))
* **api:** api update ([c638c5b](https://github.com/cameo6/gmt-typescript-sdk/commit/c638c5b8d0e9108290ea40d544136cb13c3fd107))
* **api:** api update ([b77f172](https://github.com/cameo6/gmt-typescript-sdk/commit/b77f172a9bfc578f460e7de7e6217c81324cadf6))
* **api:** api update ([e05a33a](https://github.com/cameo6/gmt-typescript-sdk/commit/e05a33ab3e38c44db4b984f64ed3aa768301aae2))
* **api:** api update ([9ed1a0a](https://github.com/cameo6/gmt-typescript-sdk/commit/9ed1a0a48165321493d4cb89f2f809327f335ac2))
* **api:** api update ([2b2765f](https://github.com/cameo6/gmt-typescript-sdk/commit/2b2765f88d44f2d3708df15212d81242d4eef2ac))
* **api:** api update ([cfee460](https://github.com/cameo6/gmt-typescript-sdk/commit/cfee4607748e782ffe416dc9837d5d0d76e03bc9))
* **api:** api update ([2137fc6](https://github.com/cameo6/gmt-typescript-sdk/commit/2137fc603495ba91443883abc7c2a28007f254cb))
* **api:** api update ([85a2d2e](https://github.com/cameo6/gmt-typescript-sdk/commit/85a2d2e96524c9e8ac592709c20e892644f6d5d0))
* **api:** api update ([8ac56a6](https://github.com/cameo6/gmt-typescript-sdk/commit/8ac56a62428ad9067a536e0d6449803770d5000f))
* **api:** api update ([0f4da20](https://github.com/cameo6/gmt-typescript-sdk/commit/0f4da20464c49045fab6d2f3a6e963ea7088b870))
* **api:** api update ([3855c65](https://github.com/cameo6/gmt-typescript-sdk/commit/3855c655304228c5d946d950595da83283d756f3))
* **api:** api update ([120ab7f](https://github.com/cameo6/gmt-typescript-sdk/commit/120ab7f4184856d29143ab2df78bd04c6f5347a5))
* **api:** api update ([db11c66](https://github.com/cameo6/gmt-typescript-sdk/commit/db11c66f1303c08068b5dcac1cd61a0a3a93543e))
* **api:** api update ([b2de84a](https://github.com/cameo6/gmt-typescript-sdk/commit/b2de84ac01d1348dc1cd47e5a58e726c081a1120))
* **api:** api update ([5c44ab3](https://github.com/cameo6/gmt-typescript-sdk/commit/5c44ab3e786650973665b3e0bfb7d8884c3251e2))
* **api:** api update ([ea15e37](https://github.com/cameo6/gmt-typescript-sdk/commit/ea15e37549642ae5ceab767754a27d8f0e6fbdc2))
* **api:** api update ([05ad8db](https://github.com/cameo6/gmt-typescript-sdk/commit/05ad8dbf4e0ac13247b4499fe7214af73120d510))
* **api:** api update ([868e6ff](https://github.com/cameo6/gmt-typescript-sdk/commit/868e6ff624653df5dc45ffa5c8cafe2318d70ae3))
* **api:** manual updates ([96411f6](https://github.com/cameo6/gmt-typescript-sdk/commit/96411f61be3aaba0f096ae62a97e7262acbc98b7))
* **api:** manual updates ([268b8c3](https://github.com/cameo6/gmt-typescript-sdk/commit/268b8c33e95e3a3c905f01642af413c45d816343))
* **api:** manual updates ([a71b098](https://github.com/cameo6/gmt-typescript-sdk/commit/a71b098aecb07040d5aef7a02ecc907d58f36469))
* **api:** manual updates ([c47e5ab](https://github.com/cameo6/gmt-typescript-sdk/commit/c47e5ab43dc50dd0d656fcd8644772a3ba91bd36))
* **api:** manual updates ([e7091bd](https://github.com/cameo6/gmt-typescript-sdk/commit/e7091bdb916ee75c5d8da31b1665d30a026dda59))
* **api:** manual updates ([b300380](https://github.com/cameo6/gmt-typescript-sdk/commit/b3003803b811eab4c5c3f0210f6f0fbc51f45ff9))
* **api:** manual updates ([1ed3bed](https://github.com/cameo6/gmt-typescript-sdk/commit/1ed3bed53dc0bf1c694f5446fd9d4b971fa5e696))
* **api:** manual updates ([c7db1ce](https://github.com/cameo6/gmt-typescript-sdk/commit/c7db1cec4a492b74d78dca5e1ebc745872f999a4))
* **api:** manual updates ([2343ed6](https://github.com/cameo6/gmt-typescript-sdk/commit/2343ed6c5bf9d758ae0cd51881a25ceaeb419b9f))
* **api:** manual updates ([1285154](https://github.com/cameo6/gmt-typescript-sdk/commit/1285154ddac86870b04fa30d3a6a4d45a03a40f9))
* **api:** manual updates ([92a8d61](https://github.com/cameo6/gmt-typescript-sdk/commit/92a8d61f9356c75c3d22e4e30345440ec34b6fa6))
* **api:** update pagination required ([5544fb4](https://github.com/cameo6/gmt-typescript-sdk/commit/5544fb42018942cdb8bfe212092e64653bb91c8d))
* support setting headers via env ([4a79128](https://github.com/cameo6/gmt-typescript-sdk/commit/4a79128b89576814dd9af976ec4a6564b97b585e))


### Bug Fixes

* **client:** avoid memory leak with abort signals ([b25eb48](https://github.com/cameo6/gmt-typescript-sdk/commit/b25eb487d1bf572175a22a507bb90f0a57a294dd))
* **client:** avoid removing abort listener too early ([38673ae](https://github.com/cameo6/gmt-typescript-sdk/commit/38673ae995bf3ededd7bb6aeed11fb8395c1ed0d))
* **client:** preserve URL params already embedded in path ([52450b0](https://github.com/cameo6/gmt-typescript-sdk/commit/52450b012085ee7c5c07c43e27ea6f38b63d11a6))
* **docs/contributing:** correct pnpm link command ([9a7bd05](https://github.com/cameo6/gmt-typescript-sdk/commit/9a7bd05b9b0da4b880ba54935eb009bed94ec252))
* **mcp:** correct code tool API endpoint ([bfa8652](https://github.com/cameo6/gmt-typescript-sdk/commit/bfa8652e99782167b52aa9834c213d23a37b4188))
* **mcp:** return correct lines on typescript errors ([d4c8b5b](https://github.com/cameo6/gmt-typescript-sdk/commit/d4c8b5bccc4b1beffd879c83535b265f6d1e8c31))


### Chores

* break long lines in snippets into multiline ([de4eb9e](https://github.com/cameo6/gmt-typescript-sdk/commit/de4eb9e1d7dde2234a7b714baec517f7c38ff853))
* **ci:** skip lint on metadata-only changes ([4ed8ae7](https://github.com/cameo6/gmt-typescript-sdk/commit/4ed8ae7ecec1750caf51e02dd4c59202cbc1e148))
* **ci:** skip uploading artifacts on stainless-internal branches ([36ffdeb](https://github.com/cameo6/gmt-typescript-sdk/commit/36ffdebe381aba51011efaa0f554c2d706fa007a))
* **ci:** upgrade `actions/github-script` ([76f861d](https://github.com/cameo6/gmt-typescript-sdk/commit/76f861da4fabcc5ba80cab2eb9c30e7b8836a96d))
* **client:** do not parse responses with empty content-length ([a2ba269](https://github.com/cameo6/gmt-typescript-sdk/commit/a2ba2696d7666f83ca34df7efe34a4b79da381c8))
* **client:** fix logger property type ([2e44bdc](https://github.com/cameo6/gmt-typescript-sdk/commit/2e44bdc3770d9d8302e00b99c5392eed46c5d0f9))
* **client:** restructure abort controller binding ([337656c](https://github.com/cameo6/gmt-typescript-sdk/commit/337656cec4ad481e1288d880d390b4326a601918))
* **format:** run eslint and prettier separately ([9c59f3f](https://github.com/cameo6/gmt-typescript-sdk/commit/9c59f3fe7ba00330c24f13bc9720e9a87d0363e1))
* **formatter:** run prettier and eslint separately ([7ac197b](https://github.com/cameo6/gmt-typescript-sdk/commit/7ac197bbbf4511d934c8e0a69c9cfe846c485bab))
* **internal/client:** fix form-urlencoded requests ([5743302](https://github.com/cameo6/gmt-typescript-sdk/commit/5743302c3df958a8ec22b0f278c8c8dc2448b50d))
* **internal:** avoid type checking errors with ts-reset ([6a95a6f](https://github.com/cameo6/gmt-typescript-sdk/commit/6a95a6f94b76aabe52ddf5301f00f57d11a5447f))
* **internal:** codegen related update ([f8a1368](https://github.com/cameo6/gmt-typescript-sdk/commit/f8a13681570f2f333952d1f77d921eccd29447f2))
* **internal:** codegen related update ([b57805a](https://github.com/cameo6/gmt-typescript-sdk/commit/b57805a6611e9ecbd811495ff7fee8e27c0ab4aa))
* **internal:** codegen related update ([95b6c2e](https://github.com/cameo6/gmt-typescript-sdk/commit/95b6c2edf3bd7462692b642c940c319e80912097))
* **internal:** codegen related update ([132661b](https://github.com/cameo6/gmt-typescript-sdk/commit/132661bb548de255ade801dab54122b3fc5b0fc6))
* **internal:** codegen related update ([526ea50](https://github.com/cameo6/gmt-typescript-sdk/commit/526ea5096cbff615737b155e675e9da3a453a667))
* **internal:** codegen related update ([4014b52](https://github.com/cameo6/gmt-typescript-sdk/commit/4014b52103959367d6c93ba7ba783a88490096fc))
* **internal:** codegen related update ([830686f](https://github.com/cameo6/gmt-typescript-sdk/commit/830686f612d063cd03a55bad5489888a73ea31fd))
* **internal:** configure pnpm minimumReleaseAge to 1 day ([bd47bf7](https://github.com/cameo6/gmt-typescript-sdk/commit/bd47bf73bc44ee8e9d839d10bae95c1538faea41))
* **internal:** fix pagination internals not accepting option promises ([0d068ed](https://github.com/cameo6/gmt-typescript-sdk/commit/0d068ed85ff7f0fef668854346d5ae50fd9a3f6e))
* **internal:** more robust bootstrap script ([4b77781](https://github.com/cameo6/gmt-typescript-sdk/commit/4b77781d53de7af88fa2e561583cd0fb96b0f70b))
* **internal:** move stringifyQuery implementation to internal function ([7b295f6](https://github.com/cameo6/gmt-typescript-sdk/commit/7b295f6fcc8bd285110cf76a0456a9e922a90985))
* **internal:** remove mock server code ([9056f46](https://github.com/cameo6/gmt-typescript-sdk/commit/9056f46d44942afa4362e8fb4bdb4307aa1e0b57))
* **internal:** tweak CI branches ([ed9c96d](https://github.com/cameo6/gmt-typescript-sdk/commit/ed9c96d0588eed40e6257abc8d28c5812756cc5d))
* **internal:** update `actions/checkout` version ([65d5cf9](https://github.com/cameo6/gmt-typescript-sdk/commit/65d5cf9fbfcb2900454aeb5230c6d2a84a906aaf))
* **internal:** update dependencies to address dependabot vulnerabilities ([3e95174](https://github.com/cameo6/gmt-typescript-sdk/commit/3e951748c919dd0f1e60aac3d10138e4ef529691))
* **internal:** update gitignore ([68edf00](https://github.com/cameo6/gmt-typescript-sdk/commit/68edf003e3378200f635182638bd509fe21ae229))
* **internal:** update lock file ([809995a](https://github.com/cameo6/gmt-typescript-sdk/commit/809995a01e619da10585a54fc6cb27095c4373db))
* **internal:** upgrade babel, qs, js-yaml ([c8dc486](https://github.com/cameo6/gmt-typescript-sdk/commit/c8dc486a4346ac77cf9b6eedfc45d04bb37a77db))
* **internal:** upgrade brace-expansion and @babel/helpers ([fa2e323](https://github.com/cameo6/gmt-typescript-sdk/commit/fa2e32369988806088a993ddc016e0af19769cb0))
* **internal:** upgrade eslint ([c6c9233](https://github.com/cameo6/gmt-typescript-sdk/commit/c6c9233778e9dcd60a667aca4d7055b2835eb5f7))
* **internal:** upgrade pnpm ([5c87df2](https://github.com/cameo6/gmt-typescript-sdk/commit/5c87df2e9977770da80080ccd96ed6fe0d315d0a))
* **internal:** upgrade pnpm version ([25ab47d](https://github.com/cameo6/gmt-typescript-sdk/commit/25ab47d91edfe12e071a66102979d09c2e5bba24))
* update mock server docs ([a71b62c](https://github.com/cameo6/gmt-typescript-sdk/commit/a71b62c8376cc7d586a50be352015195d3aa3d5f))
* update SDK settings ([ba00d96](https://github.com/cameo6/gmt-typescript-sdk/commit/ba00d962356eaf25216a9b6f6f77f9eeec44cbf5))
* update SDK settings ([057002a](https://github.com/cameo6/gmt-typescript-sdk/commit/057002a137bbe9f008cec40c7612c22698519b19))
* update SDK settings ([c04b599](https://github.com/cameo6/gmt-typescript-sdk/commit/c04b59946f6194ed70275d472936edfa5f309311))
* update SDK settings ([aad094a](https://github.com/cameo6/gmt-typescript-sdk/commit/aad094a6b7550d73aad32bdf606ce10d8fee8ae6))
* update SDK settings ([27b8354](https://github.com/cameo6/gmt-typescript-sdk/commit/27b83546a74b7e6ba9838a09f4526d0ee4e5cdae))
* update SDK settings ([cc0092a](https://github.com/cameo6/gmt-typescript-sdk/commit/cc0092a3804cdd5233dbf83bcff2c369116a09d7))

## 0.32.0 (2026-04-28)

Full Changelog: [v0.31.0...v0.32.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.31.0...v0.32.0)

### Features

* **api:** api update ([03e24b5](https://github.com/cameo6/gmt-typescript-sdk/commit/03e24b51efa08087aa6fd94276155f2dc75cee3b))

## 0.31.0 (2026-04-28)

Full Changelog: [v0.30.0...v0.31.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.30.0...v0.31.0)

### Features

* support setting headers via env ([47dc465](https://github.com/cameo6/gmt-typescript-sdk/commit/47dc465211f0a3ffd1a1f57526d60f9f659b7a2b))


### Chores

* **formatter:** run prettier and eslint separately ([913b1fa](https://github.com/cameo6/gmt-typescript-sdk/commit/913b1fabfed4403526e6532c9007335fc5caf5e0))
* **internal:** codegen related update ([7640f42](https://github.com/cameo6/gmt-typescript-sdk/commit/7640f42e452cc0666c94e0b81c61e2ccbfe2948a))
* **internal:** more robust bootstrap script ([e1f72ab](https://github.com/cameo6/gmt-typescript-sdk/commit/e1f72abc7e469929c0d4753e8f4a717289423fac))

## 0.30.0 (2026-04-11)

Full Changelog: [v0.29.0...v0.30.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.29.0...v0.30.0)

### Features

* **api:** api update ([bb6d8af](https://github.com/cameo6/gmt-typescript-sdk/commit/bb6d8af0beda98bd9b31fd7c25e155a50ac71354))

## 0.29.0 (2026-04-10)

Full Changelog: [v0.28.0...v0.29.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.28.0...v0.29.0)

### Features

* **api:** api update ([be3a3d0](https://github.com/cameo6/gmt-typescript-sdk/commit/be3a3d0dc06f5aa81f414d9f10d9aac86536134e))


### Chores

* **internal:** codegen related update ([fd70dd3](https://github.com/cameo6/gmt-typescript-sdk/commit/fd70dd3be93be7940636f9666bcea1e6a8c0d7e4))

## 0.28.0 (2026-04-08)

Full Changelog: [v0.27.0...v0.28.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.27.0...v0.28.0)

### Features

* **api:** manual updates ([003d523](https://github.com/cameo6/gmt-typescript-sdk/commit/003d523a65098607f4b3282fa02f1142ff833b16))

## 0.27.0 (2026-04-08)

Full Changelog: [v0.26.0...v0.27.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.26.0...v0.27.0)

### Features

* **api:** api update ([cbe4d4e](https://github.com/cameo6/gmt-typescript-sdk/commit/cbe4d4eb8f9aede6e59f9825096336ec1cc9d254))

## 0.26.0 (2026-04-08)

Full Changelog: [v0.25.0...v0.26.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.25.0...v0.26.0)

### Features

* **api:** add telegram ([152e148](https://github.com/cameo6/gmt-typescript-sdk/commit/152e1487e9559e6fa91b646171794745d727fb27))

## 0.25.0 (2026-04-03)

Full Changelog: [v0.24.1...v0.25.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.24.1...v0.25.0)

### Features

* **api:** api update ([5306d96](https://github.com/cameo6/gmt-typescript-sdk/commit/5306d9640513a8aac8791cf5f3757ac002c3020f))

## 0.24.1 (2026-04-03)

Full Changelog: [v0.24.0...v0.24.1](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.24.0...v0.24.1)

### Chores

* **ci:** skip lint on metadata-only changes ([4ed8ae7](https://github.com/cameo6/gmt-typescript-sdk/commit/4ed8ae7ecec1750caf51e02dd4c59202cbc1e148))

## 0.24.0 (2026-03-24)

Full Changelog: [v0.23.0...v0.24.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.23.0...v0.24.0)

### Features

* **api:** api update ([41d9cd3](https://github.com/cameo6/gmt-typescript-sdk/commit/41d9cd30284398c579ea2d801037eb6396003cc9))


### Chores

* **internal:** update gitignore ([df83b37](https://github.com/cameo6/gmt-typescript-sdk/commit/df83b377f8897b7a32cc07a4d6595d3a39c311a1))

## 0.23.0 (2026-03-23)

Full Changelog: [v0.22.0...v0.23.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.22.0...v0.23.0)

### Features

* **api:** api update ([e499501](https://github.com/cameo6/gmt-typescript-sdk/commit/e499501404022c951cdf821542bc3bee3f2e6c47))

## 0.22.0 (2026-03-19)

Full Changelog: [v0.21.0...v0.22.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.21.0...v0.22.0)

### Features

* **api:** manual updates ([9a838cd](https://github.com/cameo6/gmt-typescript-sdk/commit/9a838cd127d074f4185de026999b077c029dd4f9))

## 0.21.0 (2026-03-19)

Full Changelog: [v0.20.0...v0.21.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.20.0...v0.21.0)

### Features

* **api:** api update ([7f40be3](https://github.com/cameo6/gmt-typescript-sdk/commit/7f40be3fe1d1ba74a6ec793c45f6a96c59cfb60b))

## 0.20.0 (2026-03-19)

Full Changelog: [v0.19.2...v0.20.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.19.2...v0.20.0)

### Features

* **api:** manual updates ([3760ca4](https://github.com/cameo6/gmt-typescript-sdk/commit/3760ca40c262e01ba8f6bffbfd7633650acbf7b8))


### Chores

* **internal:** tweak CI branches ([408412b](https://github.com/cameo6/gmt-typescript-sdk/commit/408412be9d2b05aacab1c262db28e96c9790e246))
* **internal:** update dependencies to address dependabot vulnerabilities ([d1bbeee](https://github.com/cameo6/gmt-typescript-sdk/commit/d1bbeee45d46e47c4af3a1b24ebdc80fef64f955))

## 0.19.2 (2026-03-07)

Full Changelog: [v0.19.1...v0.19.2](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.19.1...v0.19.2)

### Bug Fixes

* **client:** preserve URL params already embedded in path ([73e50c3](https://github.com/cameo6/gmt-typescript-sdk/commit/73e50c3d6960b0d1daf6884ec1ca4e147d562795))


### Chores

* **ci:** skip uploading artifacts on stainless-internal branches ([2ecfc6e](https://github.com/cameo6/gmt-typescript-sdk/commit/2ecfc6ee89eb73c4e8446f6823cbbacb523ed847))
* **internal:** codegen related update ([03b08f4](https://github.com/cameo6/gmt-typescript-sdk/commit/03b08f4344e53b4613ff0717481a59a5fa8f9c6a))
* **internal:** codegen related update ([c07ff19](https://github.com/cameo6/gmt-typescript-sdk/commit/c07ff194195e2c95604cf9b9e4cf12264beca722))
* **internal:** move stringifyQuery implementation to internal function ([c6ea76f](https://github.com/cameo6/gmt-typescript-sdk/commit/c6ea76f94cae98d0c1446b6c130e6e6ddce4232a))

## 0.19.1 (2026-02-24)

Full Changelog: [v0.19.0...v0.19.1](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.19.0...v0.19.1)

### Bug Fixes

* **docs/contributing:** correct pnpm link command ([ed3487d](https://github.com/cameo6/gmt-typescript-sdk/commit/ed3487d11d88b3a51bf03671991a3e4142583775))


### Chores

* **internal:** upgrade pnpm version ([10f82bd](https://github.com/cameo6/gmt-typescript-sdk/commit/10f82bd3ae43ed1b855807b96202071c725e3e73))

## 0.19.0 (2026-02-20)

Full Changelog: [v0.18.0...v0.19.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.18.0...v0.19.0)

### Features

* **api:** api update ([9846cf3](https://github.com/cameo6/gmt-typescript-sdk/commit/9846cf3a801da7a9ca69b63b21c5cb90ef807704))


### Chores

* **internal/client:** fix form-urlencoded requests ([3d5f291](https://github.com/cameo6/gmt-typescript-sdk/commit/3d5f2919a3892512d4f69a43d02aefb0c521ba8e))
* **internal:** remove mock server code ([a55ea6c](https://github.com/cameo6/gmt-typescript-sdk/commit/a55ea6c5bac58b92fe0b1d60a21c9c9cb046677b))
* update mock server docs ([8cdb621](https://github.com/cameo6/gmt-typescript-sdk/commit/8cdb621af59d6eae5e67544c19897a442013572d))

## 0.18.0 (2026-02-16)

Full Changelog: [v0.17.0...v0.18.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.17.0...v0.18.0)

### Features

* **api:** api update ([2b68e33](https://github.com/cameo6/gmt-typescript-sdk/commit/2b68e3364ae5e0ee50a7b18b05b80d6d376db71f))

## 0.17.0 (2026-02-12)

Full Changelog: [v0.16.0...v0.17.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.16.0...v0.17.0)

### Features

* **api:** api update ([7c3872b](https://github.com/cameo6/gmt-typescript-sdk/commit/7c3872bebd35b5a6d9831c3ffeee7bf3791bea49))


### Chores

* **internal:** avoid type checking errors with ts-reset ([d6d41df](https://github.com/cameo6/gmt-typescript-sdk/commit/d6d41df007f15c7423a04ae0a644a5bc998e8861))

## 0.16.0 (2026-02-11)

Full Changelog: [v0.15.0...v0.16.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.15.0...v0.16.0)

### Features

* **api:** manual updates ([bfe7f3d](https://github.com/cameo6/gmt-typescript-sdk/commit/bfe7f3d0e5882cc85c325bc2897ade3f4d347743))

## 0.15.0 (2026-02-11)

Full Changelog: [v0.14.0...v0.15.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.14.0...v0.15.0)

### Features

* **api:** api update ([6b28dff](https://github.com/cameo6/gmt-typescript-sdk/commit/6b28dff65178f775550ae32ad16fd1a24c7c82a7))

## 0.14.0 (2026-02-11)

Full Changelog: [v0.13.0...v0.14.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.13.0...v0.14.0)

### Features

* **api:** api update ([ca79c00](https://github.com/cameo6/gmt-typescript-sdk/commit/ca79c00b93b6bddc26d1f09ed3c57ec7b0e75b77))

## 0.13.0 (2026-02-10)

Full Changelog: [v0.12.0...v0.13.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.12.0...v0.13.0)

### Features

* **api:** manual updates ([6f41b38](https://github.com/cameo6/gmt-typescript-sdk/commit/6f41b386cd5daf5632ab3aadc94cfe5dbdc2f7e9))

## 0.12.0 (2026-02-10)

Full Changelog: [v0.11.2...v0.12.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.11.2...v0.12.0)

### Features

* **api:** manual updates ([cbbaa0c](https://github.com/cameo6/gmt-typescript-sdk/commit/cbbaa0c09c0155b18da599da36832d939992be1f))

## 0.11.2 (2026-02-09)

Full Changelog: [v0.11.1...v0.11.2](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.11.1...v0.11.2)

### Chores

* update SDK settings ([ba00d96](https://github.com/cameo6/gmt-typescript-sdk/commit/ba00d962356eaf25216a9b6f6f77f9eeec44cbf5))
* update SDK settings ([057002a](https://github.com/cameo6/gmt-typescript-sdk/commit/057002a137bbe9f008cec40c7612c22698519b19))

## 0.11.1 (2026-02-09)

Full Changelog: [v0.11.0...v0.11.1](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.11.0...v0.11.1)

### Chores

* update SDK settings ([c04b599](https://github.com/cameo6/gmt-typescript-sdk/commit/c04b59946f6194ed70275d472936edfa5f309311))
* update SDK settings ([aad094a](https://github.com/cameo6/gmt-typescript-sdk/commit/aad094a6b7550d73aad32bdf606ce10d8fee8ae6))

## 0.11.0 (2026-02-09)

Full Changelog: [v0.10.0...v0.11.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.10.0...v0.11.0)

### Features

* **api:** manual updates ([5185c66](https://github.com/cameo6/gmt-typescript-sdk/commit/5185c66cad804ff46547298a3e298ad87c4c7def))

## 0.10.0 (2026-02-09)

Full Changelog: [v0.9.2...v0.10.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.9.2...v0.10.0)

### Features

* **api:** api update ([aa75389](https://github.com/cameo6/gmt-typescript-sdk/commit/aa7538926983f301df148a54360c3684c8adebfb))


### Chores

* **internal:** fix pagination internals not accepting option promises ([b6ce57e](https://github.com/cameo6/gmt-typescript-sdk/commit/b6ce57ebc396699247ecb4a57add825879c9cf80))
* **internal:** upgrade pnpm ([1ded41f](https://github.com/cameo6/gmt-typescript-sdk/commit/1ded41f98083d8de2e5704b0ff6fac221b653406))

## 0.9.2 (2026-02-06)

Full Changelog: [v0.9.1...v0.9.2](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.9.1...v0.9.2)

### Bug Fixes

* **client:** avoid removing abort listener too early ([830c6cd](https://github.com/cameo6/gmt-typescript-sdk/commit/830c6cda4fea8a9a6973a400ef89aacae4143f4d))


### Chores

* **client:** do not parse responses with empty content-length ([4312648](https://github.com/cameo6/gmt-typescript-sdk/commit/43126481c96c33a5ed026129d67a395c94f44617))
* **client:** restructure abort controller binding ([c826dc0](https://github.com/cameo6/gmt-typescript-sdk/commit/c826dc07b90c284cc9915858553b6fae739d9fd6))

## 0.9.1 (2026-02-03)

Full Changelog: [v0.9.0...v0.9.1](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.9.0...v0.9.1)

### Bug Fixes

* **client:** avoid memory leak with abort signals ([159465b](https://github.com/cameo6/gmt-typescript-sdk/commit/159465ba342f78150784137b7013525270e6b489))

## 0.9.0 (2026-01-27)

Full Changelog: [v0.8.0...v0.9.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.8.0...v0.9.0)

### Features

* **api:** api update ([3434e7b](https://github.com/cameo6/gmt-typescript-sdk/commit/3434e7b9471de7ceb19cae54f69160cef5a33063))


### Chores

* **ci:** upgrade `actions/github-script` ([d31e8b5](https://github.com/cameo6/gmt-typescript-sdk/commit/d31e8b51b0a82702fb947e5ecc1e1bb4ef91486e))

## 0.8.0 (2026-01-23)

Full Changelog: [v0.7.0...v0.8.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.7.0...v0.8.0)

### Features

* **api:** api update ([c9bf65a](https://github.com/cameo6/gmt-typescript-sdk/commit/c9bf65a1992ebc725c929e35baa3fdda23844bcb))


### Chores

* break long lines in snippets into multiline ([e87727a](https://github.com/cameo6/gmt-typescript-sdk/commit/e87727a918f28843541c3eec253b19e048df3240))
* **internal:** codegen related update ([5200609](https://github.com/cameo6/gmt-typescript-sdk/commit/52006090ae1e5a501ca2b13866ac22dd6cc37ab7))
* **internal:** update `actions/checkout` version ([fed8d38](https://github.com/cameo6/gmt-typescript-sdk/commit/fed8d381dc5a1ef3203f7700dfaf533b535d929c))
* **internal:** update lock file ([aa915c3](https://github.com/cameo6/gmt-typescript-sdk/commit/aa915c3b0e4b0668f3abe04a90131dabcd1fea87))
* **internal:** upgrade babel, qs, js-yaml ([1df3ed1](https://github.com/cameo6/gmt-typescript-sdk/commit/1df3ed177bc80ccd7e2e56d79da23f36ef8af87b))
* **internal:** upgrade brace-expansion and @babel/helpers ([959a8b4](https://github.com/cameo6/gmt-typescript-sdk/commit/959a8b4970bf07f3d9e52d187799ff27214a480d))

## 0.7.0 (2025-12-19)

Full Changelog: [v0.6.0...v0.7.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.6.0...v0.7.0)

### Features

* **api:** api update ([c08b696](https://github.com/cameo6/gmt-typescript-sdk/commit/c08b696f9488525e47d03a812615c51b2107e3ee))

## 0.6.0 (2025-12-18)

Full Changelog: [v0.5.1...v0.6.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.5.1...v0.6.0)

### Features

* **api:** add refund repository ([a287dab](https://github.com/cameo6/gmt-typescript-sdk/commit/a287dab9bdfeb012e986bc5470b441527c740e34))
* **api:** add webhooks endpoint ([18ea157](https://github.com/cameo6/gmt-typescript-sdk/commit/18ea1572c2085a323c54d97e4d6b4d320ec359a4))
* **api:** api update ([c7f5f9a](https://github.com/cameo6/gmt-typescript-sdk/commit/c7f5f9a34157ec6979d7d1156ffe14b35712434b))
* **api:** api update ([380a133](https://github.com/cameo6/gmt-typescript-sdk/commit/380a133c7ab77c372073a6e457f5637d014f8aad))
* **api:** api update ([281ba24](https://github.com/cameo6/gmt-typescript-sdk/commit/281ba24beaf314fc3092776a5ebbddd8c4b921ac))


### Bug Fixes

* **mcp:** correct code tool API endpoint ([688c160](https://github.com/cameo6/gmt-typescript-sdk/commit/688c16095585e1213c550d28ae8e5274a70e3e76))


### Chores

* **internal:** codegen related update ([fca4a0c](https://github.com/cameo6/gmt-typescript-sdk/commit/fca4a0c85bf1457b486f31f15703322acc70f35b))

## 0.5.1 (2025-12-06)

Full Changelog: [v0.5.0...v0.5.1](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.5.0...v0.5.1)

### Bug Fixes

* **mcp:** return correct lines on typescript errors ([537a2da](https://github.com/cameo6/gmt-typescript-sdk/commit/537a2da720cb4036adcc41a1dcaa5719c062c143))


### Chores

* **client:** fix logger property type ([60b7174](https://github.com/cameo6/gmt-typescript-sdk/commit/60b71746267b128f336ee5dfbe3d89fc7ac8d1bc))
* **internal:** codegen related update ([9465c2e](https://github.com/cameo6/gmt-typescript-sdk/commit/9465c2e3079089d3e0c612ef2abde834dbc4cc24))
* **internal:** configure pnpm minimumReleaseAge to 1 day ([a0d1e41](https://github.com/cameo6/gmt-typescript-sdk/commit/a0d1e4161167fa72d70c5e36e255d0c905358a1f))
* **internal:** upgrade eslint ([26bf8df](https://github.com/cameo6/gmt-typescript-sdk/commit/26bf8df4e4cf6b7f2a1d7e87116a005983fd9050))

## 0.5.0 (2025-11-28)

Full Changelog: [v0.4.0...v0.5.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.4.0...v0.5.0)

### Features

* **api:** api update ([8e2ceda](https://github.com/cameo6/gmt-typescript-sdk/commit/8e2cedaaaf633212d6390d6b28c8bbc2d2704f6f))

## 0.4.0 (2025-11-28)

Full Changelog: [v0.3.0...v0.4.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.3.0...v0.4.0)

### Features

* **api:** api update ([05ad8db](https://github.com/cameo6/gmt-typescript-sdk/commit/05ad8dbf4e0ac13247b4499fe7214af73120d510))

## 0.3.0 (2025-11-28)

Full Changelog: [v0.2.0...v0.3.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.2.0...v0.3.0)

### Features

* **api:** api update ([868e6ff](https://github.com/cameo6/gmt-typescript-sdk/commit/868e6ff624653df5dc45ffa5c8cafe2318d70ae3))
* **api:** manual updates ([2343ed6](https://github.com/cameo6/gmt-typescript-sdk/commit/2343ed6c5bf9d758ae0cd51881a25ceaeb419b9f))

## 0.2.0 (2025-11-27)

Full Changelog: [v0.1.0...v0.2.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.1.0...v0.2.0)

### Features

* **api:** add pagination ([7f94a48](https://github.com/cameo6/gmt-typescript-sdk/commit/7f94a48336b49645a4da3540f8e4b3db043c7ffe))
* **api:** update pagination required ([5544fb4](https://github.com/cameo6/gmt-typescript-sdk/commit/5544fb42018942cdb8bfe212092e64653bb91c8d))

## 0.1.0 (2025-11-27)

Full Changelog: [v0.0.1...v0.1.0](https://github.com/cameo6/gmt-typescript-sdk/compare/v0.0.1...v0.1.0)

### Features

* **api:** manual updates ([1285154](https://github.com/cameo6/gmt-typescript-sdk/commit/1285154ddac86870b04fa30d3a6a4d45a03a40f9))
* **api:** manual updates ([92a8d61](https://github.com/cameo6/gmt-typescript-sdk/commit/92a8d61f9356c75c3d22e4e30345440ec34b6fa6))


### Chores

* update SDK settings ([27b8354](https://github.com/cameo6/gmt-typescript-sdk/commit/27b83546a74b7e6ba9838a09f4526d0ee4e5cdae))
* update SDK settings ([cc0092a](https://github.com/cameo6/gmt-typescript-sdk/commit/cc0092a3804cdd5233dbf83bcff2c369116a09d7))
