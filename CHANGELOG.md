# Changelog

## [0.8.3](https://github.com/nhinata/bumpvet/compare/v0.8.2...v0.8.3) (2026-12-13)


### Bug Fixes

* read a name from PAX headers or GNU long names only where node-tar reads it one way ([#155](https://github.com/nhinata/bumpvet/issues/155)) ([fe69646](https://github.com/nhinata/bumpvet/commit/fe69646c03ee23f00e8d61b1ccb16098003fae79))

## [0.8.2](https://github.com/nhinata/bumpvet/compare/v0.8.1...v0.8.2) (2026-11-25)


### Bug Fixes

* keep where a lockfile entry comes from apart from why bumpvet cannot read it ([#131](https://github.com/nhinata/bumpvet/issues/131)) ([c6464d9](https://github.com/nhinata/bumpvet/commit/c6464d91ec21adeb38873b634e759bc26453ddf6))

## [0.8.1](https://github.com/nhinata/bumpvet/compare/v0.8.0...v0.8.1) (2026-11-22)


### Bug Fixes

* escape every character but letters, marks, numbers, punctuation, symbols and spaces in the text report ([#127](https://github.com/nhinata/bumpvet/issues/127)) ([6ed41a9](https://github.com/nhinata/bumpvet/commit/6ed41a9592a32b37d84aaf8bbb908e7a59cc6729))

## [0.8.0](https://github.com/nhinata/bumpvet/compare/v0.7.1...v0.8.0) (2026-11-21)


### ⚠ BREAKING CHANGES

* show the lockfile paths of each REVIEW and BLOCK package ([#119](https://github.com/nhinata/bumpvet/issues/119))

### Features

* show the lockfile paths of each REVIEW and BLOCK package ([#119](https://github.com/nhinata/bumpvet/issues/119)) ([566a6da](https://github.com/nhinata/bumpvet/commit/566a6da06b864517eeb1cf32475570fbe8c5352a))


### Bug Fixes

* give each kind of line in the text report its own start ([#117](https://github.com/nhinata/bumpvet/issues/117)) ([cd4bef3](https://github.com/nhinata/bumpvet/commit/cd4bef31e40508f794f94bbbcb44e57d63971073)), closes [#116](https://github.com/nhinata/bumpvet/issues/116)

## [0.7.1](https://github.com/nhinata/bumpvet/compare/v0.7.0...v0.7.1) (2026-11-13)


### Bug Fixes

* list results that differ only by package name together in the text report ([#111](https://github.com/nhinata/bumpvet/issues/111)) ([6000d16](https://github.com/nhinata/bumpvet/commit/6000d166c26b4464ba1b0b454e96eefcab071f30))

## [0.7.0](https://github.com/nhinata/bumpvet/compare/v0.6.0...v0.7.0) (2026-11-10)


### Features

* post the verdict on the pull request with the comment input ([#98](https://github.com/nhinata/bumpvet/issues/98)) ([7d0df7c](https://github.com/nhinata/bumpvet/commit/7d0df7c905e65727518de3877ec9afd0e7000d53))

## [0.6.0](https://github.com/nhinata/bumpvet/compare/v0.5.0...v0.6.0) (2026-11-07)


### ⚠ BREAKING CHANGES

* report links in the lockfile ([#92](https://github.com/nhinata/bumpvet/issues/92))

### Bug Fixes

* report links in the lockfile ([#92](https://github.com/nhinata/bumpvet/issues/92)) ([25d6498](https://github.com/nhinata/bumpvet/commit/25d6498d98a52ed9963ec700e3e33725c4ae7378)), closes [#18](https://github.com/nhinata/bumpvet/issues/18)

## [0.5.0](https://github.com/nhinata/bumpvet/compare/v0.4.1...v0.5.0) (2026-11-03)


### Features

* read install hooks from the tarballs ([#84](https://github.com/nhinata/bumpvet/issues/84)) ([f015a41](https://github.com/nhinata/bumpvet/commit/f015a4112e6f275436eebfc2e8efa05a05b7358f))

## [0.4.1](https://github.com/nhinata/bumpvet/compare/v0.4.0...v0.4.1) (2026-11-02)


### Bug Fixes

* retry failed registry requests as npm does ([#76](https://github.com/nhinata/bumpvet/issues/76)) ([54b7262](https://github.com/nhinata/bumpvet/commit/54b72626923a47cd9dd80ef6aa65b58dcd285f35)), closes [#75](https://github.com/nhinata/bumpvet/issues/75)

## [0.4.0](https://github.com/nhinata/bumpvet/compare/v0.3.0...v0.4.0) (2026-11-01)


### ⚠ BREAKING CHANGES

* remove the content signals ([#72](https://github.com/nhinata/bumpvet/issues/72))

### Features

* remove the content signals ([#72](https://github.com/nhinata/bumpvet/issues/72)) ([f84326e](https://github.com/nhinata/bumpvet/commit/f84326eacf517f0d668bba16c4764c0d04b1e46f))


### Bug Fixes

* look for lost provenance over the line of the version upgraded to ([#69](https://github.com/nhinata/bumpvet/issues/69)) ([1a67c0e](https://github.com/nhinata/bumpvet/commit/1a67c0ed2712b4d4b8be6c6333cd1a3533738a78))

## [0.3.0](https://github.com/nhinata/bumpvet/compare/v0.2.1...v0.3.0) (2026-10-31)


### Features

* content signals from the release's files ([#44](https://github.com/nhinata/bumpvet/issues/44)) ([#51](https://github.com/nhinata/bumpvet/issues/51)) ([655cece](https://github.com/nhinata/bumpvet/commit/655ceceac14d1f41ae621049e2a8c7ca09b24fb7))

## [0.2.1](https://github.com/nhinata/bumpvet/compare/v0.2.0...v0.2.1) (2026-10-26)


### Bug Fixes

* escape control and format characters in the text report and error messages ([#39](https://github.com/nhinata/bumpvet/issues/39)) ([ab431ae](https://github.com/nhinata/bumpvet/commit/ab431ae0db7d24b5b5e2e390ed0a240230cdd67c))

## [0.2.0](https://github.com/nhinata/bumpvet/compare/v0.1.1...v0.2.0) (2026-10-25)


### Features

* add a GitHub Action that vets a pull request's lockfile change ([#31](https://github.com/nhinata/bumpvet/issues/31)) ([cd1cb85](https://github.com/nhinata/bumpvet/commit/cd1cb85f0fb3ecbd1ec6fd3f20d27d2919fdb63b))

## [0.1.1](https://github.com/nhinata/bumpvet/compare/v0.1.0...v0.1.1) (2026-10-25)


### Bug Fixes

* give the reason when a registry connection is refused or closed ([#27](https://github.com/nhinata/bumpvet/issues/27)) ([0f4f5e2](https://github.com/nhinata/bumpvet/commit/0f4f5e2d0b6821eac0b7eef6d2fbd1e11cba2f27))
