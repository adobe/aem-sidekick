# [7.37.0](https://github.com/adobe/aem-sidekick/compare/v7.36.1...v7.37.0) (2026-12-21)


### Bug Fixes

* leave out auth rules chrome cannot compile ([41797c8](https://github.com/adobe/aem-sidekick/commit/41797c8ff59699412eca6cdd681df8bca3cb6b1b))
* leave out non-ascii rules and check rules before reading session rules ([1406d55](https://github.com/adobe/aem-sidekick/commit/1406d556de8d8b5754f6377f695be9db23bd592b))


### Features

* identify palette and popover opens in Sidekick RUM ([#946](https://github.com/adobe/aem-sidekick/issues/946)) ([4828b3f](https://github.com/adobe/aem-sidekick/commit/4828b3fe8d4329269f7c203724bdea320c81fe8c))

## [7.36.1](https://github.com/adobe/aem-sidekick/compare/v7.36.0...v7.36.1) (2026-12-08)


### Bug Fixes

* send site token and offer login on aem.network ([2557481](https://github.com/adobe/aem-sidekick/commit/255748153ecd6f1281a5ccd662d566e49972c998))

# [7.36.0](https://github.com/adobe/aem-sidekick/compare/v7.35.1...v7.36.0) (2026-11-11)


### Features

* add support for author.aem.live ([#936](https://github.com/adobe/aem-sidekick/issues/936)) ([#937](https://github.com/adobe/aem-sidekick/issues/937)) ([e1973e2](https://github.com/adobe/aem-sidekick/commit/e1973e2dc72b73988d2d9637bf793c4fc4b5ff87))

## [7.35.1](https://github.com/adobe/aem-sidekick/compare/v7.35.0...v7.35.1) (2026-10-29)


### Bug Fixes

* target resource root for bulk operations on new admin api ([#931](https://github.com/adobe/aem-sidekick/issues/931)) ([4e57623](https://github.com/adobe/aem-sidekick/commit/4e57623f1c3ab419b0ea164d5f1250e45654e76a))

# [7.35.0](https://github.com/adobe/aem-sidekick/compare/v7.34.4...v7.35.0) (2026-10-27)


### Features

* use api.aem.live by default ([#919](https://github.com/adobe/aem-sidekick/issues/919)) ([2029a8f](https://github.com/adobe/aem-sidekick/commit/2029a8f26be1edb3bfd7d553404d520e82370c08))

## [7.34.4](https://github.com/adobe/aem-sidekick/compare/v7.34.3...v7.34.4) (2026-10-26)


### Bug Fixes

* **build:** namespace all spectrum components sp-* to sk-* ([#909](https://github.com/adobe/aem-sidekick/issues/909)) ([37238e2](https://github.com/adobe/aem-sidekick/commit/37238e2ba71ac160c29c9c819def8424ae7a9ce4))

## [7.34.3](https://github.com/adobe/aem-sidekick/compare/v7.34.2...v7.34.3) (2026-10-20)


### Bug Fixes

* show source menu item for hlx6 sites in env switcher ([#926](https://github.com/adobe/aem-sidekick/issues/926)) ([87bf83a](https://github.com/adobe/aem-sidekick/commit/87bf83adb67e3c5ca806e75923bc7334ebb39214))

## [7.34.2](https://github.com/adobe/aem-sidekick/compare/v7.34.1...v7.34.2) (2026-10-15)


### Bug Fixes

* **auth:** exclude aem.adobe.com from token injection ([#925](https://github.com/adobe/aem-sidekick/issues/925)) ([12135fe](https://github.com/adobe/aem-sidekick/commit/12135fe3e0657440b556c5180e982f07067a0bd2))

## [7.34.1](https://github.com/adobe/aem-sidekick/compare/v7.34.0...v7.34.1) (2026-09-15)


### Bug Fixes

* defer mixer site authentication ([bf011d7](https://github.com/adobe/aem-sidekick/commit/bf011d7fefcfd343ac4e448e1735496cea3e8909))
* give the mixer its own env instead of folding it into live ([6245822](https://github.com/adobe/aem-sidekick/commit/6245822527413c3935ac30ac965ae01477c3ca97))
* recognize aem.network hosts ([8f92a87](https://github.com/adobe/aem-sidekick/commit/8f92a8773478256f343f94210354f2dd41fc5c5d))
* recognize aem.network hosts ([afddf80](https://github.com/adobe/aem-sidekick/commit/afddf8083965682beca602579d799042bbe71bfe))
* rename Mixer environment to Network ([b9d9f63](https://github.com/adobe/aem-sidekick/commit/b9d9f63925f6ba3be7716f5ac5cb12e88ab8b7ce))
* require plugins to declare the mixer scope explicitly ([7e55841](https://github.com/adobe/aem-sidekick/commit/7e5584172ffc4372c239f0bcfba5a93b366d2008))

# [7.34.0](https://github.com/adobe/aem-sidekick/compare/v7.33.3...v7.34.0) (2026-09-04)


### Features

* **login:** streamline sign-in flow with auto sign-in option ([#905](https://github.com/adobe/aem-sidekick/issues/905)) ([d0d10bf](https://github.com/adobe/aem-sidekick/commit/d0d10bf4b93b5268787023054b3080312d6dc63a))

## [7.33.3](https://github.com/adobe/aem-sidekick/compare/v7.33.2...v7.33.3) (2026-09-02)


### Bug Fixes

* **auth:** inject site token for HEAD requests to delivery domains ([#907](https://github.com/adobe/aem-sidekick/issues/907)) ([f722891](https://github.com/adobe/aem-sidekick/commit/f722891ea56aa1f12736b40bb2b06c7378f11f0e))

## [7.33.2](https://github.com/adobe/aem-sidekick/compare/v7.33.1...v7.33.2) (2026-09-01)


### Bug Fixes

* env switcher fails on pages with a global sp-menu ([#901](https://github.com/adobe/aem-sidekick/issues/901)) ([e2cc963](https://github.com/adobe/aem-sidekick/commit/e2cc963052470393672df509ff32073faad82452))

## [7.33.1](https://github.com/adobe/aem-sidekick/compare/v7.33.0...v7.33.1) (2026-08-31)


### Bug Fixes

* **auth:** swap session rules atomically to prevent intermittent 401s ([c91f9a5](https://github.com/adobe/aem-sidekick/commit/c91f9a5dbe65730dceabe5dc4cc69015bf91e739))

# [7.33.0](https://github.com/adobe/aem-sidekick/compare/v7.32.14...v7.33.0) (2026-07-08)


### Features

* **login:** surface sign-in hint when hidden on 401/403 error page ([#885](https://github.com/adobe/aem-sidekick/issues/885)) ([ddb1f09](https://github.com/adobe/aem-sidekick/commit/ddb1f0952f2b5090ce50407b144d9604edce4827))

## [7.32.14](https://github.com/adobe/aem-sidekick/compare/v7.32.13...v7.32.14) (2026-07-01)


### Bug Fixes

* **cache-buster:** escape all regex metacharacters in domain filter ([#880](https://github.com/adobe/aem-sidekick/issues/880)) ([1f4b260](https://github.com/adobe/aem-sidekick/commit/1f4b260e427308ae2fb9c34cbc851dfb2c04b90a))

## [7.32.13](https://github.com/adobe/aem-sidekick/compare/v7.32.12...v7.32.13) (2026-06-27)


### Bug Fixes

* **status:** use extensionless paths in admin requests for documents ([#878](https://github.com/adobe/aem-sidekick/issues/878)) ([867baf3](https://github.com/adobe/aem-sidekick/commit/867baf389bda9fa57508a27114b892d8bc836f5e))

## [7.32.12](https://github.com/adobe/aem-sidekick/compare/v7.32.11...v7.32.12) (2026-06-24)


### Bug Fixes

* **login:** always force account selection ([#876](https://github.com/adobe/aem-sidekick/issues/876)) ([41041eb](https://github.com/adobe/aem-sidekick/commit/41041eb2e4948fe67319a6e349d5890b5a65ee15))

## [7.32.11](https://github.com/adobe/aem-sidekick/compare/v7.32.10...v7.32.11) (2026-06-23)


### Bug Fixes

* **deps:** update external fixes ([#873](https://github.com/adobe/aem-sidekick/issues/873)) ([d549da5](https://github.com/adobe/aem-sidekick/commit/d549da5e22d5c96807c284233d208502260759a7))

## [7.32.10](https://github.com/adobe/aem-sidekick/compare/v7.32.9...v7.32.10) (2026-06-08)


### Bug Fixes

* **deps:** update external fixes ([#871](https://github.com/adobe/aem-sidekick/issues/871)) ([ab6707e](https://github.com/adobe/aem-sidekick/commit/ab6707e6a9dcb30234d118443fc4172ce4580f1c))

## [7.32.9](https://github.com/adobe/aem-sidekick/compare/v7.32.8...v7.32.9) (2026-05-26)


### Bug Fixes

* **regression:** adapt zip build to archiver 8 esm api ([#868](https://github.com/adobe/aem-sidekick/issues/868)) ([105e4a4](https://github.com/adobe/aem-sidekick/commit/105e4a4e6c707490087c2943a2a135608044dff3))

## [7.32.8](https://github.com/adobe/aem-sidekick/compare/v7.32.7...v7.32.8) (2026-05-26)


### Bug Fixes

* **deps:** update external fixes ([#866](https://github.com/adobe/aem-sidekick/issues/866)) ([31c4eef](https://github.com/adobe/aem-sidekick/commit/31c4eef65f017c4d2a394a7ab0d86bfe9f8a2f17))

## [7.32.7](https://github.com/adobe/aem-sidekick/compare/v7.32.6...v7.32.7) (2026-05-17)


### Bug Fixes

* split siteToken regexFilter to avoid 2KB compiled DFA limit ([#864](https://github.com/adobe/aem-sidekick/issues/864)) ([16f008b](https://github.com/adobe/aem-sidekick/commit/16f008bb97671f512cfc3d104a08010116005733))

## [7.32.6](https://github.com/adobe/aem-sidekick/compare/v7.32.5...v7.32.6) (2026-05-15)


### Bug Fixes

* remove redundant domain prefixes from declarativeNetRequest regexFilters ([#863](https://github.com/adobe/aem-sidekick/issues/863)) ([a8239a4](https://github.com/adobe/aem-sidekick/commit/a8239a4cbeeb3a3de0bd8f94dea92f1278b48b06))

## [7.32.5](https://github.com/adobe/aem-sidekick/compare/v7.32.4...v7.32.5) (2026-05-04)


### Bug Fixes

* translation updates (french, japanese, portuguese and chinese) ([ebfecad](https://github.com/adobe/aem-sidekick/commit/ebfecad37abe5c2f6a6ac731acaf2ac6296dd4e9))

## [7.32.4](https://github.com/adobe/aem-sidekick/compare/v7.32.3...v7.32.4) (2026-04-28)


### Bug Fixes

* multiple fixes around project management, sharepoint share url recogniton  ([#853](https://github.com/adobe/aem-sidekick/issues/853)) ([6ac1943](https://github.com/adobe/aem-sidekick/commit/6ac19431b1f4b5c24932c517f19ff9bb6ae00046)), closes [#852](https://github.com/adobe/aem-sidekick/issues/852) [#374](https://github.com/adobe/aem-sidekick/issues/374) [#857](https://github.com/adobe/aem-sidekick/issues/857)

## [7.32.3](https://github.com/adobe/aem-sidekick/compare/v7.32.2...v7.32.3) (2026-04-21)


### Bug Fixes

* remove import projects from legacy sidekick ([#849](https://github.com/adobe/aem-sidekick/issues/849)) ([72bf202](https://github.com/adobe/aem-sidekick/commit/72bf2025d5b088bcd99a9895b3b3b1e175df2f23)), closes [#850](https://github.com/adobe/aem-sidekick/issues/850)

## [7.32.2](https://github.com/adobe/aem-sidekick/compare/v7.32.1...v7.32.2) (2026-04-20)


### Bug Fixes

* do not swallow bulk error message, remove correct project from shared content source ([4efe913](https://github.com/adobe/aem-sidekick/commit/4efe913c24f0fb04707d23abdb8c87379f6aabc6))

## [7.32.1](https://github.com/adobe/aem-sidekick/compare/v7.32.0...v7.32.1) (2026-04-16)


### Bug Fixes

* prevent popovers from auto-closing on SharePoint viewer pages ([#669](https://github.com/adobe/aem-sidekick/issues/669)) ([#841](https://github.com/adobe/aem-sidekick/issues/841)) ([446ef11](https://github.com/adobe/aem-sidekick/commit/446ef11f8bd7a43b2ae6e8f4d22924eb70e64ac2))

# [7.32.0](https://github.com/adobe/aem-sidekick/compare/v7.31.2...v7.32.0) (2026-04-01)


### Features

* support server-processed section metadata in view doc source ([#834](https://github.com/adobe/aem-sidekick/issues/834)) ([547dd3f](https://github.com/adobe/aem-sidekick/commit/547dd3f9e9866bc8774af740e729eaa1254f251e))

## [7.31.2](https://github.com/adobe/aem-sidekick/compare/v7.31.1...v7.31.2) (2026-03-28)


### Bug Fixes

* allow head requests for site token rules ([8bac4bb](https://github.com/adobe/aem-sidekick/commit/8bac4bbb0a4995b7219f77d57f33df35c947099a))

## [7.31.1](https://github.com/adobe/aem-sidekick/compare/v7.31.0...v7.31.1) (2026-03-19)


### Bug Fixes

* single configurable video limit ([#823](https://github.com/adobe/aem-sidekick/issues/823)) ([a29066e](https://github.com/adobe/aem-sidekick/commit/a29066ec169a0df06328d3cf9f89b7af06913414))

# [7.31.0](https://github.com/adobe/aem-sidekick/compare/v7.30.1...v7.31.0) (2026-03-19)


### Features

* allow token from tools.aem.live to trusted domains ([#825](https://github.com/adobe/aem-sidekick/issues/825)) ([5c5f804](https://github.com/adobe/aem-sidekick/commit/5c5f80439612d074149c2f0a5a1455fdd0f0fe2a))

## [7.30.1](https://github.com/adobe/aem-sidekick/compare/v7.30.0...v7.30.1) (2026-03-16)


### Bug Fixes

* remove duplicate fireEvent call in unpublish plugin ([#819](https://github.com/adobe/aem-sidekick/issues/819)) ([29f70de](https://github.com/adobe/aem-sidekick/commit/29f70dee0d61c364e4e8dbcafe9d3932f7e2cf26))

# [7.30.0](https://github.com/adobe/aem-sidekick/compare/v7.29.0...v7.30.0) (2026-03-13)


### Features

* disable caching on modifying actions and manual reload ([#809](https://github.com/adobe/aem-sidekick/issues/809)) ([fe80a6f](https://github.com/adobe/aem-sidekick/commit/fe80a6f0e68be18e86b085a019ff7a646489b174))

# [7.29.0](https://github.com/adobe/aem-sidekick/compare/v7.28.2...v7.29.0) (2026-03-09)


### Features

* confirm delete/unpublish by typing page path ([#813](https://github.com/adobe/aem-sidekick/issues/813)) ([3c9d51f](https://github.com/adobe/aem-sidekick/commit/3c9d51f278087e6771d55d748d95af9bead2eec0))

## [7.28.2](https://github.com/adobe/aem-sidekick/compare/v7.28.1...v7.28.2) (2026-02-25)


### Bug Fixes

* usage of contentSourceEditPattern ([#804](https://github.com/adobe/aem-sidekick/issues/804)) ([e667151](https://github.com/adobe/aem-sidekick/commit/e667151def1da4b34c96fc5efadf18d687a63fa0))

## [7.28.1](https://github.com/adobe/aem-sidekick/compare/v7.28.0...v7.28.1) (2026-02-11)


### Bug Fixes

* broken external messaging in chrome v145 ([#796](https://github.com/adobe/aem-sidekick/issues/796)) ([029fd00](https://github.com/adobe/aem-sidekick/commit/029fd009121ab0790458649cf1e4811b796adbc5))

# [7.28.0](https://github.com/adobe/aem-sidekick/compare/v7.27.9...v7.28.0) (2026-02-10)


### Features

* doubleclick on drag handle resets position ([#795](https://github.com/adobe/aem-sidekick/issues/795)) ([9865ba9](https://github.com/adobe/aem-sidekick/commit/9865ba9a88ab51815932e226cb5eccbcc8203423))

## [7.27.9](https://github.com/adobe/aem-sidekick/compare/v7.27.8...v7.27.9) (2026-02-05)


### Bug Fixes

* activating config files no longer supported ([#789](https://github.com/adobe/aem-sidekick/issues/789)) ([9c8672b](https://github.com/adobe/aem-sidekick/commit/9c8672b77ca8507f19e3a5b33b001da449c1cc7f))

## [7.27.8](https://github.com/adobe/aem-sidekick/compare/v7.27.7...v7.27.8) (2026-02-03)


### Bug Fixes

* RC 20260203 ([#791](https://github.com/adobe/aem-sidekick/issues/791)) ([4e7abcd](https://github.com/adobe/aem-sidekick/commit/4e7abcdaff25dc93c4800c97b63c31644e71c8b4))

## [7.27.7](https://github.com/adobe/aem-sidekick/compare/v7.27.6...v7.27.7) (2026-01-27)


### Bug Fixes

* support new jobs api ([#786](https://github.com/adobe/aem-sidekick/issues/786)) ([a91a410](https://github.com/adobe/aem-sidekick/commit/a91a4104abd80cc278b93b1c977d4e464ed668ce))

## [7.27.6](https://github.com/adobe/aem-sidekick/compare/v7.27.5...v7.27.6) (2026-01-24)


### Bug Fixes

* exclude well-known adobe domains from sharepoint candidates ([#783](https://github.com/adobe/aem-sidekick/issues/783)) ([619d4d6](https://github.com/adobe/aem-sidekick/commit/619d4d6bad6a96fbfeac0e15140fa45c295f9859))

## [7.27.5](https://github.com/adobe/aem-sidekick/compare/v7.27.4...v7.27.5) (2026-01-22)


### Bug Fixes

* ignore buttons from bulk selection in sharepoint ([#782](https://github.com/adobe/aem-sidekick/issues/782)) ([0e70641](https://github.com/adobe/aem-sidekick/commit/0e7064199772d776dfe91ec04a6b8f5296f05370))

## [7.27.4](https://github.com/adobe/aem-sidekick/compare/v7.27.3...v7.27.4) (2026-01-22)


### Bug Fixes

* use new admin api if configured ([#777](https://github.com/adobe/aem-sidekick/issues/777)) ([8d2047e](https://github.com/adobe/aem-sidekick/commit/8d2047eebf6d6af6aa23b1e3a87d993ab488acb0))

## [7.27.3](https://github.com/adobe/aem-sidekick/compare/v7.27.2...v7.27.3) (2026-01-12)


### Bug Fixes

* filter undefined projects ([#769](https://github.com/adobe/aem-sidekick/issues/769)) ([36c18a8](https://github.com/adobe/aem-sidekick/commit/36c18a8d4b1c4ca4546fb31f3e2204c802b53767))

## [7.27.2](https://github.com/adobe/aem-sidekick/compare/v7.27.1...v7.27.2) (2026-01-09)


### Bug Fixes

* bulk selection in gdrive broken ([#771](https://github.com/adobe/aem-sidekick/issues/771)) ([0b2e51e](https://github.com/adobe/aem-sidekick/commit/0b2e51e90fb3857892291e146a6a619c9965cbe3))

## [7.27.1](https://github.com/adobe/aem-sidekick/compare/v7.27.0...v7.27.1) (2026-01-08)


### Bug Fixes

* remove obsolete scriptUrl from site store ([#767](https://github.com/adobe/aem-sidekick/issues/767)) ([090dc12](https://github.com/adobe/aem-sidekick/commit/090dc1291f813e2835093ad222fcfb0157b08af1))

# [7.27.0](https://github.com/adobe/aem-sidekick/compare/v7.26.2...v7.27.0) (2026-01-06)


### Features

* add support for new admin api ([#765](https://github.com/adobe/aem-sidekick/issues/765)) ([52f17c5](https://github.com/adobe/aem-sidekick/commit/52f17c5ace0714b39ff43b730fe59def56f8a1cd))

## [7.26.2](https://github.com/adobe/aem-sidekick/compare/v7.26.1...v7.26.2) (2026-01-05)


### Bug Fixes

* refresh page after projct import ([#764](https://github.com/adobe/aem-sidekick/issues/764)) ([18b71c9](https://github.com/adobe/aem-sidekick/commit/18b71c98d8e83abe4ba7f2847a07fc46bdebe1af))

## [7.26.1](https://github.com/adobe/aem-sidekick/compare/v7.26.0...v7.26.1) (2025-12-22)


### Bug Fixes

* revert hlx6 admin support due to regression ([#762](https://github.com/adobe/aem-sidekick/issues/762)) ([e67a8b8](https://github.com/adobe/aem-sidekick/commit/e67a8b8db389208a798f2707c3f12764001b8ad9))

# [7.26.0](https://github.com/adobe/aem-sidekick/compare/v7.25.4...v7.26.0) (2025-12-20)


### Features

* support new admin api ([#702](https://github.com/adobe/aem-sidekick/issues/702)) ([77dd085](https://github.com/adobe/aem-sidekick/commit/77dd085ac209ccf56845bb9766074baa3019b352))

## [7.25.4](https://github.com/adobe/aem-sidekick/compare/v7.25.3...v7.25.4) (2025-12-17)


### Bug Fixes

* move project admin to tools ([#736](https://github.com/adobe/aem-sidekick/issues/736)) ([ab11423](https://github.com/adobe/aem-sidekick/commit/ab11423d1c06c476b63ce92678c518358228b837))

## [7.25.3](https://github.com/adobe/aem-sidekick/compare/v7.25.2...v7.25.3) (2025-12-09)


### Bug Fixes

* localize tooltip and activate copy all button for localized column names for path/url/href/link ([ad9d866](https://github.com/adobe/aem-sidekick/commit/ad9d86602296c593f42df5c871807b2101cd6fc6))

## [7.25.2](https://github.com/adobe/aem-sidekick/compare/v7.25.1...v7.25.2) (2025-12-08)


### Bug Fixes

* ensure relative image urls are handled correctly ([#734](https://github.com/adobe/aem-sidekick/issues/734)) ([f823b5e](https://github.com/adobe/aem-sidekick/commit/f823b5edefe5b732f94d42a14c2380c07ccfdbd7))

## [7.25.1](https://github.com/adobe/aem-sidekick/compare/v7.25.0...v7.25.1) (2025-12-05)


### Bug Fixes

* closed sidekick can crash page when being resized ([#739](https://github.com/adobe/aem-sidekick/issues/739)) ([6348766](https://github.com/adobe/aem-sidekick/commit/6348766e946d9ee67a9a583add3cd8045a0ca897))
* **regression:** add back border radius ([c8754e9](https://github.com/adobe/aem-sidekick/commit/c8754e96fc319acdd08cc4356cf9e4b0a60b7c4c))
* restore box-shadow visibility for action bar ([#733](https://github.com/adobe/aem-sidekick/issues/733)) ([eaf05aa](https://github.com/adobe/aem-sidekick/commit/eaf05aa7860d11c5e665619a6dccf180e57c3168))

# [7.25.0](https://github.com/adobe/aem-sidekick/compare/v7.24.1...v7.25.0) (2025-11-18)


### Features

* **env-switcher:** show source item for DA by default ([#731](https://github.com/adobe/aem-sidekick/issues/731)) ([d868c8f](https://github.com/adobe/aem-sidekick/commit/d868c8f33d4e776f0d57ebe1ef60f2d813c8f965))

## [7.24.1](https://github.com/adobe/aem-sidekick/compare/v7.24.0...v7.24.1) (2025-11-17)


### Bug Fixes

* 429 from backend on status request shows generic error message ([#728](https://github.com/adobe/aem-sidekick/issues/728)) ([4396e27](https://github.com/adobe/aem-sidekick/commit/4396e27f5b2d72d8a5c75f7a32eed804a2801f33))

# [7.24.0](https://github.com/adobe/aem-sidekick/compare/v7.23.3...v7.24.0) (2025-11-13)


### Features

* ability to reposition sidekick ([#720](https://github.com/adobe/aem-sidekick/issues/720)) ([7a44e38](https://github.com/adobe/aem-sidekick/commit/7a44e383484d422c8ba1985be7b9979c3848042c)), closes [#714](https://github.com/adobe/aem-sidekick/issues/714)

## [7.23.3](https://github.com/adobe/aem-sidekick/compare/v7.23.2...v7.23.3) (2025-11-12)


### Bug Fixes

* popover iframe should allow clipboard write ([#726](https://github.com/adobe/aem-sidekick/issues/726)) ([6406545](https://github.com/adobe/aem-sidekick/commit/6406545ffbc934ffc85ae736cfe1844063ec625b))

## [7.23.2](https://github.com/adobe/aem-sidekick/compare/v7.23.1...v7.23.2) (2025-11-10)


### Bug Fixes

* revert sharepoint lookup optimization ([#722](https://github.com/adobe/aem-sidekick/issues/722)) ([e7aafd4](https://github.com/adobe/aem-sidekick/commit/e7aafd44da9cdca5e9e6ed230505c34c0a98d3df))

## [7.23.1](https://github.com/adobe/aem-sidekick/compare/v7.23.0...v7.23.1) (2025-11-10)


### Bug Fixes

* improve error messages ([#719](https://github.com/adobe/aem-sidekick/issues/719)) ([d1b0c12](https://github.com/adobe/aem-sidekick/commit/d1b0c12010c85aa0940669991e07a63cfbada1c4))
* improve error messages ([#719](https://github.com/adobe/aem-sidekick/issues/719)) ([6cbe8bc](https://github.com/adobe/aem-sidekick/commit/6cbe8bcea0e14b11f0f5ff91857cb42eb1ec432f))

# [7.23.0](https://github.com/adobe/aem-sidekick/compare/v7.22.2...v7.23.0) (2025-11-06)


### Bug Fixes

* copy icon with sorting alignment and minor fixes ([a6be3fa](https://github.com/adobe/aem-sidekick/commit/a6be3fa721aaae7664edaa9e7c4499df14c268e5))
* sorting when no columns obj available ([233ffa7](https://github.com/adobe/aem-sidekick/commit/233ffa70260348caedabcb77a258ca03a59d04ab))


### Features

* add copy button to url/path column ([5ba6c01](https://github.com/adobe/aem-sidekick/commit/5ba6c0168d3d3ece9ef7560ba19ee6c129160bd4))
* add green check confirmation on copy ([81948d4](https://github.com/adobe/aem-sidekick/commit/81948d4bc4fa63ead774d183eea84c99ebcf1f47))

## [7.22.2](https://github.com/adobe/aem-sidekick/compare/v7.22.1...v7.22.2) (2025-10-23)


### Bug Fixes

* **deps:** update external fixes ([#703](https://github.com/adobe/aem-sidekick/issues/703)) ([ab5e96d](https://github.com/adobe/aem-sidekick/commit/ab5e96ddf9a666a9adc0590b1b56558d15af5a4d))

## [7.22.1](https://github.com/adobe/aem-sidekick/compare/v7.22.0...v7.22.1) (2025-10-23)


### Bug Fixes

* **login:** display email only if no name ([#707](https://github.com/adobe/aem-sidekick/issues/707)) ([d9bdc73](https://github.com/adobe/aem-sidekick/commit/d9bdc7383439ada3c0b78f033f3072e1de72aa65)), closes [#708](https://github.com/adobe/aem-sidekick/issues/708)

# [7.22.0](https://github.com/adobe/aem-sidekick/compare/v7.21.0...v7.22.0) (2025-10-22)


### Features

* add resize popover and palette APIs ([#705](https://github.com/adobe/aem-sidekick/issues/705)) ([573c464](https://github.com/adobe/aem-sidekick/commit/573c46490ffef34953e58764008d8caec7c0cb7d))

# [7.21.0](https://github.com/adobe/aem-sidekick/compare/v7.20.1...v7.21.0) (2025-10-21)


### Features

* add palette and popover close APIs ([#704](https://github.com/adobe/aem-sidekick/issues/704)) ([9ab6ed6](https://github.com/adobe/aem-sidekick/commit/9ab6ed64d17afd98a582d0c757c43ddeca9c9b48))

## [7.20.1](https://github.com/adobe/aem-sidekick/compare/v7.20.0...v7.20.1) (2025-10-08)


### Bug Fixes

* **auth:** allow localhost during auth CORS header config ([4834f85](https://github.com/adobe/aem-sidekick/commit/4834f85569f4b3c1a9049c211aed38bb6af1bad3))
* **auth:** simplify localhost regex to port 3000 only ([4cedfee](https://github.com/adobe/aem-sidekick/commit/4cedfee84ab1a10e9a93253d0543a4ff9ea846e3))
* **auth:** update test to match localhost regex pattern ([36fd793](https://github.com/adobe/aem-sidekick/commit/36fd7934828a8250db5f351656609724b1d0cd15))

# [7.20.0](https://github.com/adobe/aem-sidekick/compare/v7.19.7...v7.20.0) (2025-10-03)


### Features

* optimize sharepoint lookups ([#696](https://github.com/adobe/aem-sidekick/issues/696)) ([2a9748e](https://github.com/adobe/aem-sidekick/commit/2a9748e407463c04d6002b735ee6eaa0c0df7e3f))

## [7.19.7](https://github.com/adobe/aem-sidekick/compare/v7.19.6...v7.19.7) (2025-10-03)


### Bug Fixes

* add auth token for put requests ([#698](https://github.com/adobe/aem-sidekick/issues/698)) ([12f6387](https://github.com/adobe/aem-sidekick/commit/12f63879cded07f3d4466582dc7782403f8ecd41))

## [7.19.6](https://github.com/adobe/aem-sidekick/compare/v7.19.5...v7.19.6) (2025-09-30)


### Bug Fixes

* updated translations ([#693](https://github.com/adobe/aem-sidekick/issues/693)) ([240a1fb](https://github.com/adobe/aem-sidekick/commit/240a1fbab24db11471b17920601f28193d981345))

## [7.19.5](https://github.com/adobe/aem-sidekick/compare/v7.19.4...v7.19.5) (2025-09-23)


### Bug Fixes

* **bulk:** permanent spinner after preview & navigation ([#692](https://github.com/adobe/aem-sidekick/issues/692)) ([c1241f6](https://github.com/adobe/aem-sidekick/commit/c1241f69402b209f4f1f0a1cb2a044af3fd6c969))

## [7.19.4](https://github.com/adobe/aem-sidekick/compare/v7.19.3...v7.19.4) (2025-09-23)


### Bug Fixes

* support dynamic file size limits ([7b2aab3](https://github.com/adobe/aem-sidekick/commit/7b2aab30de6a4a8c32a2db4142c463c040927406))

## [7.19.3](https://github.com/adobe/aem-sidekick/compare/v7.19.2...v7.19.3) (2025-09-17)


### Bug Fixes

* **env-switcher:** source label always falls back on contentSourceType ([#689](https://github.com/adobe/aem-sidekick/issues/689)) ([f91beb8](https://github.com/adobe/aem-sidekick/commit/f91beb865dd7ed370ad1fc07eb75c0473078466a))

## [7.19.2](https://github.com/adobe/aem-sidekick/compare/v7.19.1...v7.19.2) (2025-09-17)


### Bug Fixes

* columns key is no longer supported in the OOTB json ([dae88e7](https://github.com/adobe/aem-sidekick/commit/dae88e7113995ffd1481670cb8ce19f06e5fd4c2))

## [7.19.1](https://github.com/adobe/aem-sidekick/compare/v7.19.0...v7.19.1) (2025-09-15)


### Bug Fixes

* **env-switcher:** define source label first based on sourceLocation,… ([#683](https://github.com/adobe/aem-sidekick/issues/683)) ([81bf03e](https://github.com/adobe/aem-sidekick/commit/81bf03e38a4a12549d86f5dc1067a340d08289ae))

# [7.19.0](https://github.com/adobe/aem-sidekick/compare/v7.18.2...v7.19.0) (2025-09-15)


### Features

* RC 20250910 ([fd23442](https://github.com/adobe/aem-sidekick/commit/fd23442ba7c2d74b7789a5f0b96a1e2da9d3c9d0))

## [7.18.2](https://github.com/adobe/aem-sidekick/compare/v7.18.1...v7.18.2) (2025-09-05)


### Bug Fixes

* error code typos ([#673](https://github.com/adobe/aem-sidekick/issues/673)) ([fe4dfda](https://github.com/adobe/aem-sidekick/commit/fe4dfdaa9f7707d66a00b3b161451897ee5881b3))

## [7.18.1](https://github.com/adobe/aem-sidekick/compare/v7.18.0...v7.18.1) (2025-09-05)


### Bug Fixes

* add project hints for gdrive lookup ([8a8ba09](https://github.com/adobe/aem-sidekick/commit/8a8ba09218187b0c5bcaaffa7c3cb78b567139ea))

# [7.18.0](https://github.com/adobe/aem-sidekick/compare/v7.17.1...v7.18.0) (2025-09-02)


### Features

* always provide error details in toast ([#667](https://github.com/adobe/aem-sidekick/issues/667)) ([d77516a](https://github.com/adobe/aem-sidekick/commit/d77516a76990c879b55ea8cea816c1c92d0057b9))

## [7.17.1](https://github.com/adobe/aem-sidekick/compare/v7.17.0...v7.17.1) (2025-08-27)


### Bug Fixes

* token expiry calculation ([#663](https://github.com/adobe/aem-sidekick/issues/663)) ([4f67928](https://github.com/adobe/aem-sidekick/commit/4f679282bc2886b2d2f52d91cf1e398d85b96ac4))

# [7.17.0](https://github.com/adobe/aem-sidekick/compare/v7.16.2...v7.17.0) (2025-08-23)


### Features

* add site with login hint ([#661](https://github.com/adobe/aem-sidekick/issues/661)) ([f7eba07](https://github.com/adobe/aem-sidekick/commit/f7eba07fc51949dc0b7fcbab2cf14a3314546ded))

## [7.16.2](https://github.com/adobe/aem-sidekick/compare/v7.16.1...v7.16.2) (2025-08-20)


### Bug Fixes

* broken bulk selection when gemini is enabled in gdrive ([#658](https://github.com/adobe/aem-sidekick/issues/658)) ([9c0b671](https://github.com/adobe/aem-sidekick/commit/9c0b6718c4474e597a2f5bf626b8377eda9ac56f))

## [7.16.1](https://github.com/adobe/aem-sidekick/compare/v7.16.0...v7.16.1) (2025-08-19)


### Bug Fixes

* remove site api to support org/site ([#657](https://github.com/adobe/aem-sidekick/issues/657)) ([55b696b](https://github.com/adobe/aem-sidekick/commit/55b696beb93400ef4fdd5d19b14c4fd311e3cefd))

# [7.16.0](https://github.com/adobe/aem-sidekick/compare/v7.15.1...v7.16.0) (2025-08-18)


### Features

* add site api ([#655](https://github.com/adobe/aem-sidekick/issues/655)) ([ae5f1c4](https://github.com/adobe/aem-sidekick/commit/ae5f1c4729689a0c672b888fa9518c3775841137))

## [7.15.1](https://github.com/adobe/aem-sidekick/compare/v7.15.0...v7.15.1) (2025-08-12)


### Bug Fixes

* issue 520 - hide results count if not present in data ([d35fa62](https://github.com/adobe/aem-sidekick/commit/d35fa621450d50f9d91a735d308435002d8a6bf5))
* toggle view on multi sheets where excel hasn't been published live yet ([af826fe](https://github.com/adobe/aem-sidekick/commit/af826fecbb4490ea10fe20dcf802006a0fcc937f))

# [7.15.0](https://github.com/adobe/aem-sidekick/compare/v7.14.3...v7.15.0) (2025-08-06)


### Bug Fixes

* **bulk:** custom plugin override not respected ([#643](https://github.com/adobe/aem-sidekick/issues/643)) ([805a889](https://github.com/adobe/aem-sidekick/commit/805a889bfb488d0b2beaae089b268c0054105c81))


### Features

* **preview:** configurable word save delay ([#645](https://github.com/adobe/aem-sidekick/issues/645)) ([16c1369](https://github.com/adobe/aem-sidekick/commit/16c1369338385aae50a085eb8d0cabc9b9241793))

## [7.14.3](https://github.com/adobe/aem-sidekick/compare/v7.14.2...v7.14.3) (2025-07-17)


### Bug Fixes

* Translations Update, please integrate ([#635](https://github.com/adobe/aem-sidekick/issues/635)) ([9651104](https://github.com/adobe/aem-sidekick/commit/9651104e9bb1edfca929817e52b14b2114faee03))
* update project loses id ([#637](https://github.com/adobe/aem-sidekick/issues/637)) ([ba0a748](https://github.com/adobe/aem-sidekick/commit/ba0a74816835af21c17b6f0e8b1b244bab3e257a))

## [7.14.2](https://github.com/adobe/aem-sidekick/compare/v7.14.1...v7.14.2) (2025-07-14)


### Bug Fixes

* **deps:** update external fixes ([#634](https://github.com/adobe/aem-sidekick/issues/634)) ([e861fdb](https://github.com/adobe/aem-sidekick/commit/e861fdb8fc4e7172cd26dd08840e0aa90442e455))

## [7.14.1](https://github.com/adobe/aem-sidekick/compare/v7.14.0...v7.14.1) (2025-07-14)


### Bug Fixes

* only update existing project if status 200 ([#633](https://github.com/adobe/aem-sidekick/issues/633)) ([55b8342](https://github.com/adobe/aem-sidekick/commit/55b8342efeb0306147863cb9deec60a4869c9eaa))

# [7.14.0](https://github.com/adobe/aem-sidekick/compare/v7.13.6...v7.14.0) (2025-07-10)


### Features

* only fetch status when needed ([#610](https://github.com/adobe/aem-sidekick/issues/610)) ([7d1c0f7](https://github.com/adobe/aem-sidekick/commit/7d1c0f73a75072a86105206916c0ea0a5fe666e0))

## [7.13.6](https://github.com/adobe/aem-sidekick/compare/v7.13.5...v7.13.6) (2025-07-06)


### Bug Fixes

* passConfig does not pass all custom hosts ([#623](https://github.com/adobe/aem-sidekick/issues/623)) ([1128e4b](https://github.com/adobe/aem-sidekick/commit/1128e4bae17f036aed691928dfe93f608fd4b656))

## [7.13.5](https://github.com/adobe/aem-sidekick/compare/v7.13.4...v7.13.5) (2025-06-24)


### Bug Fixes

* bulk preview for adobe events ([#614](https://github.com/adobe/aem-sidekick/issues/614)) ([f9a9e70](https://github.com/adobe/aem-sidekick/commit/f9a9e70e941fb1e0fefe3e6ecd725a6776ecb1e1))

## [7.13.4](https://github.com/adobe/aem-sidekick/compare/v7.13.3...v7.13.4) (2025-06-18)


### Bug Fixes

* clean up dynamic rule before adding new one ([#608](https://github.com/adobe/aem-sidekick/issues/608)) ([8ed7b63](https://github.com/adobe/aem-sidekick/commit/8ed7b6329d6983231382f51c0fc72c7730a6f773))

## [7.13.3](https://github.com/adobe/aem-sidekick/compare/v7.13.2...v7.13.3) (2025-06-17)


### Bug Fixes

* add project failing with site that is not originalSite ([#601](https://github.com/adobe/aem-sidekick/issues/601)) ([e9f7d3d](https://github.com/adobe/aem-sidekick/commit/e9f7d3d0263787f812f8c453479595371a268d8f)), closes [#600](https://github.com/adobe/aem-sidekick/issues/600)

## [7.13.2](https://github.com/adobe/aem-sidekick/compare/v7.13.1...v7.13.2) (2025-06-16)


### Bug Fixes

* abort auto-save after 2s ([#602](https://github.com/adobe/aem-sidekick/issues/602)) ([836719e](https://github.com/adobe/aem-sidekick/commit/836719e8a7f41f25fe990294a4457b563aa71435))

## [7.13.1](https://github.com/adobe/aem-sidekick/compare/v7.13.0...v7.13.1) (2025-06-13)


### Bug Fixes

* also inject site token in sub frames ([#598](https://github.com/adobe/aem-sidekick/issues/598)) ([f6b672d](https://github.com/adobe/aem-sidekick/commit/f6b672dcea66a9bd26a0d4e3b2e058cf7d23db5b))

# [7.13.0](https://github.com/adobe/aem-sidekick/compare/v7.12.0...v7.13.0) (2025-06-11)


### Features

* force word to save on preview ([#588](https://github.com/adobe/aem-sidekick/issues/588)) ([e182fc4](https://github.com/adobe/aem-sidekick/commit/e182fc441d3318aa958445c5d78ae87f67a11121)), closes [#596](https://github.com/adobe/aem-sidekick/issues/596)

# [7.12.0](https://github.com/adobe/aem-sidekick/compare/v7.11.4...v7.12.0) (2025-06-10)


### Features

* project management and json diff ([9c5602a](https://github.com/adobe/aem-sidekick/commit/9c5602aa09d01d88c86df82cd97331c27f74146b))

## [7.11.4](https://github.com/adobe/aem-sidekick/compare/v7.11.3...v7.11.4) (2025-06-06)


### Bug Fixes

* **bulk:** google drive selection no longer recognized ([#592](https://github.com/adobe/aem-sidekick/issues/592)) ([0948c70](https://github.com/adobe/aem-sidekick/commit/0948c7084a8c498f1f4772b2aa19dcf0b9588f0d))

## [7.11.3](https://github.com/adobe/aem-sidekick/compare/v7.11.2...v7.11.3) (2025-05-26)


### Bug Fixes

* popover plugin pre-loading iframe and not working in menu ([#540](https://github.com/adobe/aem-sidekick/issues/540), [#579](https://github.com/adobe/aem-sidekick/issues/579)) ([30a5377](https://github.com/adobe/aem-sidekick/commit/30a53774bdf431e97513f0a9c751267082185d7b))

## [7.11.2](https://github.com/adobe/aem-sidekick/compare/v7.11.1...v7.11.2) (2025-05-20)


### Bug Fixes

* broken bulk selection when gemini is enabled in gdrive ([#578](https://github.com/adobe/aem-sidekick/issues/578)) ([8cf29c3](https://github.com/adobe/aem-sidekick/commit/8cf29c3f8b2556da3d2a6f6cadf4f9faaa0b9e49))

## [7.11.1](https://github.com/adobe/aem-sidekick/compare/v7.11.0...v7.11.1) (2025-05-20)


### Bug Fixes

* **bulk:** selection no longer detected in sharepoint ([#575](https://github.com/adobe/aem-sidekick/issues/575)) ([4b9c56e](https://github.com/adobe/aem-sidekick/commit/4b9c56e80d90bc6e648caf99d0298981f2a90585))

# [7.11.0](https://github.com/adobe/aem-sidekick/compare/v7.10.1...v7.11.0) (2025-05-16)


### Features

* **env-switcher:** show review env if custom review host defined ([#567](https://github.com/adobe/aem-sidekick/issues/567)) ([5bb9fd4](https://github.com/adobe/aem-sidekick/commit/5bb9fd495314df1c2fc917c2f6f7de4391f5ccf4))

## [7.10.1](https://github.com/adobe/aem-sidekick/compare/v7.10.0...v7.10.1) (2025-05-14)


### Bug Fixes

* update site deletes project properties ([#564](https://github.com/adobe/aem-sidekick/issues/564)) ([36690eb](https://github.com/adobe/aem-sidekick/commit/36690eba10eb24138ace37171064a5b919d59d4a))

# [7.10.0](https://github.com/adobe/aem-sidekick/compare/v7.9.0...v7.10.0) (2025-05-12)


### Features

* allow trusted origins to update project config ([#553](https://github.com/adobe/aem-sidekick/issues/553)) ([247b42e](https://github.com/adobe/aem-sidekick/commit/247b42e4a2e01e2b907d54df638bb213c30b0892))

# [7.9.0](https://github.com/adobe/aem-sidekick/compare/v7.8.0...v7.9.0) (2025-04-30)


### Bug Fixes

* **deps:** update external fixes ([#536](https://github.com/adobe/aem-sidekick/issues/536)) ([687ccae](https://github.com/adobe/aem-sidekick/commit/687ccaeef30965e0065468beeef8fed96ff150a8))
* hide the overflow caused by the pre element in JSON view ([#547](https://github.com/adobe/aem-sidekick/issues/547)) ([94bb468](https://github.com/adobe/aem-sidekick/commit/94bb4682fb3530e124a3ca31750eb95c78064a79))
* rename conflicting spectrum custom elements ([#542](https://github.com/adobe/aem-sidekick/issues/542)) ([3fcfcfd](https://github.com/adobe/aem-sidekick/commit/3fcfcfdb3caa18bea7b2f88266bca2e11e95d2fd))
* rename sp-button ([#550](https://github.com/adobe/aem-sidekick/issues/550)) ([2ac3c3c](https://github.com/adobe/aem-sidekick/commit/2ac3c3c2c3129dd1795ad21f635d06656a294b7c))
* show x-error on 400 preview error if no error code ([#551](https://github.com/adobe/aem-sidekick/issues/551)) ([fc85bb5](https://github.com/adobe/aem-sidekick/commit/fc85bb5526dcf33c928a24af1e70766df446a3e0))


### Features

* trigger login flow for org ([#543](https://github.com/adobe/aem-sidekick/issues/543)) ([e40ef73](https://github.com/adobe/aem-sidekick/commit/e40ef73542ac9415d36808fd570c410f533e049b))

# [7.8.0](https://github.com/adobe/aem-sidekick/compare/v7.7.1...v7.8.0) (2025-04-14)


### Features

* auto-update of added project ([#535](https://github.com/adobe/aem-sidekick/issues/535)) ([5db2213](https://github.com/adobe/aem-sidekick/commit/5db22133da08818a589cab0b6e57fb0cb28eed20))

## [7.7.1](https://github.com/adobe/aem-sidekick/compare/v7.7.0...v7.7.1) (2025-04-09)


### Bug Fixes

* **guessAEMSite:** DOM check not tight enough ([a447e69](https://github.com/adobe/aem-sidekick/commit/a447e69e2866933ecbcfa309e03949ccb62b0ebe))

# [7.7.0](https://github.com/adobe/aem-sidekick/compare/v7.6.0...v7.7.0) (2025-04-04)


### Bug Fixes

* toggle config picker ([#526](https://github.com/adobe/aem-sidekick/issues/526)) ([3efcf02](https://github.com/adobe/aem-sidekick/commit/3efcf02d4465b5fc535394d9d03359574cd4e9c0))


### Features

* show user with last mod date ([#524](https://github.com/adobe/aem-sidekick/issues/524)) ([ecf4558](https://github.com/adobe/aem-sidekick/commit/ecf455894b4ed2fd3edaccc08b3de872a39ca1d7))
* switch to live instead of production if not aem ([#519](https://github.com/adobe/aem-sidekick/issues/519)) ([0adda69](https://github.com/adobe/aem-sidekick/commit/0adda698b2177b749f97fe1925586858d057c3f0))

# [7.6.0](https://github.com/adobe/aem-sidekick/compare/v7.5.2...v7.6.0) (2025-03-26)


### Bug Fixes

* **deps:** update external major ([#487](https://github.com/adobe/aem-sidekick/issues/487)) ([cdd9eac](https://github.com/adobe/aem-sidekick/commit/cdd9eacaa6b5f1e16c1fafd908a4bbca58c209a0))
* Do not inject admin token for requests originatin on da.live ([#516](https://github.com/adobe/aem-sidekick/issues/516)) ([4fc0ef7](https://github.com/adobe/aem-sidekick/commit/4fc0ef7e83e6e3153088780f8e7798911ab2ff88))


### Features

* launch externally ([#513](https://github.com/adobe/aem-sidekick/issues/513)) ([1603299](https://github.com/adobe/aem-sidekick/commit/16032993bd5b2c97e715102588dacee9e0cf3875))

## [7.5.2](https://github.com/adobe/aem-sidekick/compare/v7.5.1...v7.5.2) (2025-03-20)


### Bug Fixes

* **deps:** update dependency mobx to v6.13.7 ([#503](https://github.com/adobe/aem-sidekick/issues/503)) ([5c10601](https://github.com/adobe/aem-sidekick/commit/5c10601de8b52acb5d22a347b4fa5be8a4bcea06))
* optionally pass reviewHost ([#510](https://github.com/adobe/aem-sidekick/issues/510)) ([fdf4af6](https://github.com/adobe/aem-sidekick/commit/fdf4af690fd93e805c001c50eb88c5b6f30fe6fb))

## [7.5.1](https://github.com/adobe/aem-sidekick/compare/v7.5.0...v7.5.1) (2025-03-05)


### Bug Fixes

* **deps:** update external fixes ([#481](https://github.com/adobe/aem-sidekick/issues/481)) ([74fb81b](https://github.com/adobe/aem-sidekick/commit/74fb81b0124ef4d3df59feaf359b8f85dc7204db))
* support newer sharepoint structure ([#490](https://github.com/adobe/aem-sidekick/issues/490)) ([8582c9c](https://github.com/adobe/aem-sidekick/commit/8582c9c5f0c26af83c623adcd769345e85973293))

# [7.5.0](https://github.com/adobe/aem-sidekick/compare/v7.4.0...v7.5.0) (2025-03-03)


### Features

* support aem.reviews ([#480](https://github.com/adobe/aem-sidekick/issues/480)) ([19e2d5c](https://github.com/adobe/aem-sidekick/commit/19e2d5c805f524d4e8fb7c81d9a82cd05eb94f79))

# [7.4.0](https://github.com/adobe/aem-sidekick/compare/v7.3.0...v7.4.0) (2025-02-25)


### Bug Fixes

* close button overhang ([#477](https://github.com/adobe/aem-sidekick/issues/477)) ([c9846af](https://github.com/adobe/aem-sidekick/commit/c9846af06f7f73c1a7cfbded4d7017a8a8c05981))
* **css:** body text-align bleed ([#466](https://github.com/adobe/aem-sidekick/issues/466)) ([4872eae](https://github.com/adobe/aem-sidekick/commit/4872eae4a7af3983ecb2daf9e3fe6c10826e7a83))
* **deps:** update external fixes ([#473](https://github.com/adobe/aem-sidekick/issues/473)) ([75cc0a3](https://github.com/adobe/aem-sidekick/commit/75cc0a3d1dcc7842769021e075b6051bd91bb270))


### Features

* allow tools.aem.live and labs.aem.live to list configured sites ([#468](https://github.com/adobe/aem-sidekick/issues/468)) ([5729c25](https://github.com/adobe/aem-sidekick/commit/5729c25287a38668382fe75ebc904217d955a349))
* **json:** improved empty message ([#467](https://github.com/adobe/aem-sidekick/issues/467)) ([acb4774](https://github.com/adobe/aem-sidekick/commit/acb477435d757b21739daa3bcf1bd59848a0535b))
* popover plugin support ([#475](https://github.com/adobe/aem-sidekick/issues/475)) ([c90a111](https://github.com/adobe/aem-sidekick/commit/c90a11162f27de67385b1cdd48dbebe1f676343c))

# [7.3.0](https://github.com/adobe/aem-sidekick/compare/v7.2.4...v7.3.0) (2025-02-14)


### Features

* login screen for protected sites ([#461](https://github.com/adobe/aem-sidekick/issues/461)) ([5884d5c](https://github.com/adobe/aem-sidekick/commit/5884d5cd5f720bf567551c16a26e2f6588d46e7c))

## [7.2.4](https://github.com/adobe/aem-sidekick/compare/v7.2.3...v7.2.4) (2025-02-04)


### Bug Fixes

* **deps:** update external fixes ([#456](https://github.com/adobe/aem-sidekick/issues/456)) ([cdfd286](https://github.com/adobe/aem-sidekick/commit/cdfd286d4c5419fe0066596d5ab3db2af0742bcb))

## [7.2.3](https://github.com/adobe/aem-sidekick/compare/v7.2.2...v7.2.3) (2025-02-03)


### Bug Fixes

* ensure every project match has an id ([2c58af1](https://github.com/adobe/aem-sidekick/commit/2c58af1957b0e1f4ffd8f212b40916ab33d81dc4))

## [7.2.2](https://github.com/adobe/aem-sidekick/compare/v7.2.1...v7.2.2) (2025-01-28)


### Bug Fixes

* better localized config error messages ([#444](https://github.com/adobe/aem-sidekick/issues/444)) ([9d45562](https://github.com/adobe/aem-sidekick/commit/9d4556217ab303a1daef0bdf39141aa8aef60324))
* **i18n:** readd deleted strings ([#447](https://github.com/adobe/aem-sidekick/issues/447)) ([dad582b](https://github.com/adobe/aem-sidekick/commit/dad582bd702d3ba9bfb84dc9f48689b7bf52aa76))
* setting inital theme as dark for json view ([#445](https://github.com/adobe/aem-sidekick/issues/445)) ([dab680a](https://github.com/adobe/aem-sidekick/commit/dab680adcf90f2511dc001b434f993ebe2459158))

## [7.2.1](https://github.com/adobe/aem-sidekick/compare/v7.2.0...v7.2.1) (2025-01-27)


### Bug Fixes

* add authorization header for preload request ([#437](https://github.com/adobe/aem-sidekick/issues/437)) ([25e7d8e](https://github.com/adobe/aem-sidekick/commit/25e7d8ea748467ae470d597fd2580c738f278bb6))
* displaying the json content when sidekick is closed  ([#429](https://github.com/adobe/aem-sidekick/issues/429)) ([b42d833](https://github.com/adobe/aem-sidekick/commit/b42d83393e17622da041591dbec825ab086bb518))
* passing event detail as json object ([#430](https://github.com/adobe/aem-sidekick/issues/430)) ([17776e1](https://github.com/adobe/aem-sidekick/commit/17776e100be035e48cb93bb90053e3d8d5008c01))
* **regression:** search in multi-sheet crashes json view ([#424](https://github.com/adobe/aem-sidekick/issues/424)) ([4fea7b8](https://github.com/adobe/aem-sidekick/commit/4fea7b806d0752ce7c2a827a77eaeb574c0b10c2))
* rendering issues in combo with JSON Vue extension ([#423](https://github.com/adobe/aem-sidekick/issues/423)) ([9257c2a](https://github.com/adobe/aem-sidekick/commit/9257c2a951cfbd31ca9c936166724c07beceb3a1))
* strings starting with // characters break preview of spreadsheet ([#432](https://github.com/adobe/aem-sidekick/issues/432)) ([f11a728](https://github.com/adobe/aem-sidekick/commit/f11a7287dc26d453c94d7922064c49d61e3811a4))
* watch for theme change and apply to json view ([#419](https://github.com/adobe/aem-sidekick/issues/419)) ([6aa3c98](https://github.com/adobe/aem-sidekick/commit/6aa3c980d8952a4c54bcf04244b30f6bab32adac))

# [7.2.0](https://github.com/adobe/aem-sidekick/compare/v7.1.4...v7.2.0) (2025-01-14)


### Bug Fixes

* **bulk:** consistent UI previewing config files ([#409](https://github.com/adobe/aem-sidekick/issues/409)) ([9f70202](https://github.com/adobe/aem-sidekick/commit/9f702024cb522447a7d1750ad5de2edb8ff9db00))
* **json:** table header and body can be mismatched ([#412](https://github.com/adobe/aem-sidekick/issues/412)) ([0a96119](https://github.com/adobe/aem-sidekick/commit/0a96119e3fc74f266e4538afcd6bd91964a7f263))


### Features

* user-friendly server error messages ([#405](https://github.com/adobe/aem-sidekick/issues/405)) ([d1275a2](https://github.com/adobe/aem-sidekick/commit/d1275a22075c84d980e15f44b0993db75e49171e))

## [7.1.4](https://github.com/adobe/aem-sidekick/compare/v7.1.3...v7.1.4) (2024-12-16)


### Bug Fixes

* **bulk:** detect selection in gdrive grid ([#401](https://github.com/adobe/aem-sidekick/issues/401)) ([29f7294](https://github.com/adobe/aem-sidekick/commit/29f7294420afd0b598612dc0ebf6c396d18ba9fd))

## [7.1.3](https://github.com/adobe/aem-sidekick/compare/v7.1.2...v7.1.3) (2024-12-06)


### Bug Fixes

* **bulk:** illegal file path handling ([#377](https://github.com/adobe/aem-sidekick/issues/377)) ([6b850c6](https://github.com/adobe/aem-sidekick/commit/6b850c6cae84b16214301622186c200dcb498bd0))
* hardcoded icon colors ([#389](https://github.com/adobe/aem-sidekick/issues/389)) ([8a75140](https://github.com/adobe/aem-sidekick/commit/8a751406160980eda62581406fec0c63ae33e12f))
* **onboarding:** hardcoded aria-label on close button ([#376](https://github.com/adobe/aem-sidekick/issues/376)) ([c65539f](https://github.com/adobe/aem-sidekick/commit/c65539f6c79e377d7a5ce6d30fe740032177c8c6))
* **preview:** empty error message ([#385](https://github.com/adobe/aem-sidekick/issues/385)) ([c891325](https://github.com/adobe/aem-sidekick/commit/c891325c81bc24c69996f21bbc3e42e7d21ea8bb))
* **sharepoint:** mp4 viewer causes 404 in status ([#371](https://github.com/adobe/aem-sidekick/issues/371)) ([f1e5d73](https://github.com/adobe/aem-sidekick/commit/f1e5d73283ed87ec71857b7459bf15a230085b67))
* **view-doc-source:** check any url ([#392](https://github.com/adobe/aem-sidekick/issues/392)) ([2bf4f7e](https://github.com/adobe/aem-sidekick/commit/2bf4f7e62cc2748e95c94d8997116ab16833f300))

## [7.1.2](https://github.com/adobe/aem-sidekick/compare/v7.1.1...v7.1.2) (2024-11-19)


### Bug Fixes

* Restrict getAuthInfo Action to trusted Adobe Origins ([#366](https://github.com/adobe/aem-sidekick/issues/366)) ([0cc413f](https://github.com/adobe/aem-sidekick/commit/0cc413f5975875b1b1acbd55331c3c8dbdab6b64))
* show accurate activity message for config files ([#367](https://github.com/adobe/aem-sidekick/issues/367)) ([ace87bd](https://github.com/adobe/aem-sidekick/commit/ace87bde2770c328363c992f190bd1a6e5f09c20))

## [7.1.1](https://github.com/adobe/aem-sidekick/compare/v7.1.0...v7.1.1) (2024-11-14)


### Bug Fixes

* cookie-less auth cleanup. remove credentials: include ([#353](https://github.com/adobe/aem-sidekick/issues/353)) ([44cba10](https://github.com/adobe/aem-sidekick/commit/44cba103e74144c9c0676ed6b236dfb8bf879134))
* disabled action buttons color ([#360](https://github.com/adobe/aem-sidekick/issues/360)) ([a1a8a52](https://github.com/adobe/aem-sidekick/commit/a1a8a52889b4d39424e1a4bea182a90ecde13701))

# [7.1.0](https://github.com/adobe/aem-sidekick/compare/v7.0.2...v7.1.0) (2024-11-12)


### Features

* display profile picture ([#349](https://github.com/adobe/aem-sidekick/issues/349)) ([67dfa9f](https://github.com/adobe/aem-sidekick/commit/67dfa9f8b46df54a0f47ad9d6fb96a68a315f149))

# [7.1.0](https://github.com/adobe/aem-sidekick/compare/v7.0.2...v7.1.0) (2024-11-12)


### Features

* display profile picture ([#349](https://github.com/adobe/aem-sidekick/issues/349)) ([67dfa9f](https://github.com/adobe/aem-sidekick/commit/67dfa9f8b46df54a0f47ad9d6fb96a68a315f149))

# [7.1.0](https://github.com/adobe/aem-sidekick/compare/v7.0.2...v7.1.0) (2024-11-12)


### Features

* display profile picture ([#349](https://github.com/adobe/aem-sidekick/issues/349)) ([67dfa9f](https://github.com/adobe/aem-sidekick/commit/67dfa9f8b46df54a0f47ad9d6fb96a68a315f149))

## [7.0.2](https://github.com/adobe/aem-sidekick/compare/v7.0.1...v7.0.2) (2024-11-06)


### Bug Fixes

* inexistent source doc opens blank page ([#340](https://github.com/adobe/aem-sidekick/issues/340)) ([1c53964](https://github.com/adobe/aem-sidekick/commit/1c53964da893aa84f70d807df5c1e519eab79d97))

## [7.0.1](https://github.com/adobe/aem-sidekick/compare/v7.0.0...v7.0.1) (2024-11-04)


### Bug Fixes

* **deps:** update external fixes ([4743a5c](https://github.com/adobe/aem-sidekick/commit/4743a5cf5231e49235e4bb9844cf6c0a4fb7f818))
* **onboarding:** reuse appStore theme and fix sort order ([#332](https://github.com/adobe/aem-sidekick/issues/332)) ([82a1ffd](https://github.com/adobe/aem-sidekick/commit/82a1ffdbf81672979af2973890bde0ebdf43b1ff)), closes [#335](https://github.com/adobe/aem-sidekick/issues/335)

# [7.0.0](https://github.com/adobe/aem-sidekick/compare/v6.0.0...v7.0.0) (2024-10-30)


### Features

* create v7 release ([3422a6f](https://github.com/adobe/aem-sidekick/commit/3422a6ff719151a90b953ceb5c357c0ab16b7258))


### BREAKING CHANGES

* redesign, updated API and eventing

# [3.0.0](https://github.com/adobe/aem-sidekick/compare/v2.4.1...v3.0.0) (2024-10-29)


### Features

* create v7 release ([6c781cc](https://github.com/adobe/aem-sidekick/commit/6c781ccb00da11e3bd3fe915d5d7d6d9df0e639e))


### BREAKING CHANGES

* redesign, updated API and eventing

## [2.4.1](https://github.com/adobe/aem-sidekick/compare/v2.4.0...v2.4.1) (2024-10-24)


### Bug Fixes

* disable manageSelection in env picker ([#307](https://github.com/adobe/aem-sidekick/issues/307)) ([ec5f6f2](https://github.com/adobe/aem-sidekick/commit/ec5f6f26f5b6be4595874cb3a00692632f913828))

# [2.4.0](https://github.com/adobe/aem-sidekick/compare/v2.3.0...v2.4.0) (2024-10-21)


### Bug Fixes

* **deps:** update external fixes ([3cefbba](https://github.com/adobe/aem-sidekick/commit/3cefbba9c389aabfa8fbd0f04083a2d5c3536ba8))


### Features

* match multiple original sites in url cache ([#316](https://github.com/adobe/aem-sidekick/issues/316)) ([fd43ee3](https://github.com/adobe/aem-sidekick/commit/fd43ee30d6ec586aacd7986afdf2d7d230ad3122))

# [2.3.0](https://github.com/adobe/aem-sidekick/compare/v2.2.0...v2.3.0) (2024-10-15)


### Features

* edit plugin ([4c31160](https://github.com/adobe/aem-sidekick/commit/4c31160976aa4948122202fed6add8807e0967c5))

# [2.2.0](https://github.com/adobe/aem-sidekick/compare/v2.1.1...v2.2.0) (2024-10-08)


### Bug Fixes

* plugin-menu in bulk mode ([#301](https://github.com/adobe/aem-sidekick/issues/301)) ([fea040d](https://github.com/adobe/aem-sidekick/commit/fea040d92d841dfd65c7146b366bd59a8ff26a1d))


### Features

* **env-switcher:** visually align source item in all envs ([9c7165c](https://github.com/adobe/aem-sidekick/commit/9c7165c18280df68498c9bba72849cbe3a612bda))
* rename reload button to update ([#304](https://github.com/adobe/aem-sidekick/issues/304)) ([1068e5a](https://github.com/adobe/aem-sidekick/commit/1068e5a935ed99240036e877b4f45a537665fb43))
* rework notifications ([#295](https://github.com/adobe/aem-sidekick/issues/295)) ([a4eb0ae](https://github.com/adobe/aem-sidekick/commit/a4eb0aeb46a40ef5d1fd598f683d39cc95e4a410))

## [2.1.1](https://github.com/adobe/aem-sidekick/compare/v2.1.0...v2.1.1) (2024-10-03)


### Bug Fixes

* handle status 400 ([#298](https://github.com/adobe/aem-sidekick/issues/298)) ([929ba68](https://github.com/adobe/aem-sidekick/commit/929ba68a6cafa44b66e2b235c5111c40d053527a))

# [2.1.0](https://github.com/adobe/aem-sidekick/compare/v2.0.0...v2.1.0) (2024-10-01)


### Features

* api to get auth info ([#294](https://github.com/adobe/aem-sidekick/issues/294)) ([f799bfb](https://github.com/adobe/aem-sidekick/commit/f799bfb1a1ec84322f42ac62d96228cfca4ad60e))

# [2.0.0](https://github.com/adobe/aem-sidekick/compare/v1.32.1...v2.0.0) (2024-09-30)


### Bug Fixes

* JSON view should not attempt to draw links for glob paths ([#286](https://github.com/adobe/aem-sidekick/issues/286)) ([8384e92](https://github.com/adobe/aem-sidekick/commit/8384e924862d314b190a5a2638416b3df699f709))
* localized SP file selection ([03f5b53](https://github.com/adobe/aem-sidekick/commit/03f5b53b44ab69dcc8bf6c922a2732a2d9aeef27))
* **preview:** disallow folders with illegal characters ([#277](https://github.com/adobe/aem-sidekick/issues/277)) ([4bbc138](https://github.com/adobe/aem-sidekick/commit/4bbc138c4b1ec725e66d7890a683423c04e516d3))
* remove check for '?' inclusion ([#291](https://github.com/adobe/aem-sidekick/issues/291)) ([69fb9cb](https://github.com/adobe/aem-sidekick/commit/69fb9cb1df8313fabce66a68785946ee06738296))
* use spectrum 2 SWC theme ([#275](https://github.com/adobe/aem-sidekick/issues/275)) ([a3e6767](https://github.com/adobe/aem-sidekick/commit/a3e6767097752821d51c38e7b4df3e3622914101))


### Code Refactoring

* event management ([#285](https://github.com/adobe/aem-sidekick/issues/285)) ([5e45d3e](https://github.com/adobe/aem-sidekick/commit/5e45d3e5d153a19d45753bc10318aa183fc0fe3b))


### BREAKING CHANGES

* renamed events

## [1.32.1](https://github.com/adobe/aem-sidekick/compare/v1.32.0...v1.32.1) (2024-09-24)


### Bug Fixes

* update manifest version before publishing ([#276](https://github.com/adobe/aem-sidekick/issues/276)) ([1891a16](https://github.com/adobe/aem-sidekick/commit/1891a164bedcdd49fd89738b3cbdc73fffe9bc3c))

# [1.32.0](https://github.com/adobe/aem-sidekick/compare/v1.31.4...v1.32.0) (2024-09-24)


### Bug Fixes

* dynamically load in ui.js ([a4fc57d](https://github.com/adobe/aem-sidekick/commit/a4fc57d5120233c1e7a1bd777dbceb1af19a71bf))
* remove dynamic import from background script ([58cc888](https://github.com/adobe/aem-sidekick/commit/58cc88814ba5f19345cb5a362e1f8c182b1e52cd))


### Features

* extensible source support ([#245](https://github.com/adobe/aem-sidekick/issues/245)) ([#268](https://github.com/adobe/aem-sidekick/issues/268)) ([a834be2](https://github.com/adobe/aem-sidekick/commit/a834be244a1f85e1036d1e7aee9ac1fe427c5861))
* **publish:** add confirm option ([#262](https://github.com/adobe/aem-sidekick/issues/262)) ([7e8e1fc](https://github.com/adobe/aem-sidekick/commit/7e8e1fc7896f44b98cab0bebd6c3551edc9b1d92))
* support transient site token ([#272](https://github.com/adobe/aem-sidekick/issues/272)) ([2aeb56a](https://github.com/adobe/aem-sidekick/commit/2aeb56a497df99e0d62106c4284b0faea0d94726))

## [1.31.4](https://github.com/adobe/aem-sidekick/compare/v1.31.3...v1.31.4) (2024-09-19)


### Bug Fixes

* switch to rum click events ([#258](https://github.com/adobe/aem-sidekick/issues/258)) ([9006c20](https://github.com/adobe/aem-sidekick/commit/9006c20f889c78e1acdf092c77901fd298d37534))

## [1.31.3](https://github.com/adobe/aem-sidekick/compare/v1.31.2...v1.31.3) (2024-09-12)


### Bug Fixes

* don't remove nocache at start of content script ([#252](https://github.com/adobe/aem-sidekick/issues/252)) ([481e499](https://github.com/adobe/aem-sidekick/commit/481e499744940e46475755b98604e69055acb5de))
* obsolete success toasts ([#256](https://github.com/adobe/aem-sidekick/issues/256)) ([69180a6](https://github.com/adobe/aem-sidekick/commit/69180a68a03b8cbb4f06ebb7b66f0ca4b69e09b7))
* update right side width calculation ([#257](https://github.com/adobe/aem-sidekick/issues/257)) ([8c5b759](https://github.com/adobe/aem-sidekick/commit/8c5b7595667f9aaf16e6ab16ed325c6a9c77d243))

## [1.31.2](https://github.com/adobe/aem-sidekick/compare/v1.31.1...v1.31.2) (2024-09-10)


### Bug Fixes

* rework palette, allow hiding ([#250](https://github.com/adobe/aem-sidekick/issues/250)) ([e95548f](https://github.com/adobe/aem-sidekick/commit/e95548fb5a0ba798563e3d091ba3fff7c838392c))

## [1.31.1](https://github.com/adobe/aem-sidekick/compare/v1.31.0...v1.31.1) (2024-09-10)


### Bug Fixes

* random session rule id ([#249](https://github.com/adobe/aem-sidekick/issues/249)) ([23027a3](https://github.com/adobe/aem-sidekick/commit/23027a35599e6b32a7946b66333e986863f7abd9))

# [1.31.0](https://github.com/adobe/aem-sidekick/compare/v1.30.2...v1.31.0) (2024-09-09)


### Features

* add cache buster ([#243](https://github.com/adobe/aem-sidekick/issues/243)) ([63a7dc5](https://github.com/adobe/aem-sidekick/commit/63a7dc5ad35ae646523395e24f10065252cb374f))

## [1.30.2](https://github.com/adobe/aem-sidekick/compare/v1.30.1...v1.30.2) (2024-08-30)


### Bug Fixes

* dispatch sidekick-ready, test statusfetched ([#240](https://github.com/adobe/aem-sidekick/issues/240)) ([bb3e8f6](https://github.com/adobe/aem-sidekick/commit/bb3e8f6eb33e0a93eda368d9f33ebe9649702f85))

## [1.30.1](https://github.com/adobe/aem-sidekick/compare/v1.30.0...v1.30.1) (2024-08-28)


### Bug Fixes

* **deps:** update external fixes ([d517619](https://github.com/adobe/aem-sidekick/commit/d5176196e23573fe768642f59958b622e13bd038))

# [1.30.0](https://github.com/adobe/aem-sidekick/compare/v1.29.0...v1.30.0) (2024-08-28)


### Features

* support cross origin request to tools and labs ([#236](https://github.com/adobe/aem-sidekick/issues/236)) ([314e2b8](https://github.com/adobe/aem-sidekick/commit/314e2b8d1c8d2f85e72abc1c9423f74c6662af1c))

# [1.29.0](https://github.com/adobe/aem-sidekick/compare/v1.28.10...v1.29.0) (2024-08-15)


### Bug Fixes

* **deps:** update external fixes ([06d1294](https://github.com/adobe/aem-sidekick/commit/06d129486f083f952ccec672c405f889d6b7a724))


### Features

* project migration ([#230](https://github.com/adobe/aem-sidekick/issues/230)) ([b8b4fc4](https://github.com/adobe/aem-sidekick/commit/b8b4fc4d73143ec6ce061310530c291879191ba3))

## [1.28.10](https://github.com/adobe/aem-sidekick/compare/v1.28.9...v1.28.10) (2024-07-30)


### Bug Fixes

* **deps:** update external fixes ([0127ea8](https://github.com/adobe/aem-sidekick/commit/0127ea888c1c47ef0c9bb6a21cc1847a75c9a82d))

## [1.28.9](https://github.com/adobe/aem-sidekick/compare/v1.28.8...v1.28.9) (2024-07-12)


### Bug Fixes

* build chrome before publishing ([#222](https://github.com/adobe/aem-sidekick/issues/222)) ([0ab6ffd](https://github.com/adobe/aem-sidekick/commit/0ab6ffd196b6a4cd108da489b096cc63f01a4c7e))

## [1.28.8](https://github.com/adobe/aem-sidekick/compare/v1.28.7...v1.28.8) (2024-07-12)


### Bug Fixes

* build chrome before publishing ([#221](https://github.com/adobe/aem-sidekick/issues/221)) ([31e031c](https://github.com/adobe/aem-sidekick/commit/31e031c8b062135fdb57c88ffa1d085f31314273))

## [1.28.7](https://github.com/adobe/aem-sidekick/compare/v1.28.6...v1.28.7) (2024-07-12)


### Bug Fixes

* trigger ci build ([#220](https://github.com/adobe/aem-sidekick/issues/220)) ([db8c2a4](https://github.com/adobe/aem-sidekick/commit/db8c2a490ba6e822fd62713f1c361bcbb200fe36))

## [1.28.6](https://github.com/adobe/aem-sidekick/compare/v1.28.5...v1.28.6) (2024-07-12)


### Bug Fixes

* trigger ci build ([457fa30](https://github.com/adobe/aem-sidekick/commit/457fa30507d99776b0b3e04d4be61544654da4fd))

## [1.28.5](https://github.com/adobe/aem-sidekick/compare/v1.28.4...v1.28.5) (2024-07-12)


### Bug Fixes

* trigger ci build ([8bb2a90](https://github.com/adobe/aem-sidekick/commit/8bb2a907fc2789bae297bd420d11e1f87b6473bb))

## [1.28.4](https://github.com/adobe/aem-sidekick/compare/v1.28.3...v1.28.4) (2024-07-12)


### Bug Fixes

* trigger ci build ([25decd8](https://github.com/adobe/aem-sidekick/commit/25decd8cea50564a7c1c7f0196b05a27682217c6))

## [1.28.3](https://github.com/adobe/aem-sidekick/compare/v1.28.2...v1.28.3) (2024-07-12)


### Bug Fixes

* remove project on prod host not working ([#219](https://github.com/adobe/aem-sidekick/issues/219)) ([5f39736](https://github.com/adobe/aem-sidekick/commit/5f3973634b7521a41cf3cec6b38e3a449d987d75))

## [1.28.2](https://github.com/adobe/aem-sidekick/compare/v1.28.1...v1.28.2) (2024-07-09)


### Bug Fixes

* special state for code and media resources ([#203](https://github.com/adobe/aem-sidekick/issues/203)) ([f40db50](https://github.com/adobe/aem-sidekick/commit/f40db5022a24a45fc1d275f5fc6f0eefa6ceedef))

## [1.28.1](https://github.com/adobe/aem-sidekick/compare/v1.28.0...v1.28.1) (2024-07-09)


### Bug Fixes

* **deps:** update external fixes ([0a8f65c](https://github.com/adobe/aem-sidekick/commit/0a8f65c197b75234229b41c4426aa18e50e7979f))

# [1.28.0](https://github.com/adobe/aem-sidekick/compare/v1.27.4...v1.28.0) (2024-07-02)


### Features

* ignore originalSite if single match ([#202](https://github.com/adobe/aem-sidekick/issues/202)) ([02d9cb3](https://github.com/adobe/aem-sidekick/commit/02d9cb3958a8878c0c87f5a4a507390dc2272316))
* special handling for config files ([#199](https://github.com/adobe/aem-sidekick/issues/199)) ([20638ca](https://github.com/adobe/aem-sidekick/commit/20638cae83808aa9c15c15a07282e4d505db5f92))

## [1.27.4](https://github.com/adobe/aem-sidekick/compare/v1.27.3...v1.27.4) (2024-07-02)


### Bug Fixes

* dividers ([#201](https://github.com/adobe/aem-sidekick/issues/201)) ([ba7a128](https://github.com/adobe/aem-sidekick/commit/ba7a12898dd0d547fb6890bde40749270fc69bf9))

## [1.27.3](https://github.com/adobe/aem-sidekick/compare/v1.27.2...v1.27.3) (2024-06-28)


### Bug Fixes

* update to latest version of SWC ([#195](https://github.com/adobe/aem-sidekick/issues/195)) ([33b2ca4](https://github.com/adobe/aem-sidekick/commit/33b2ca41001e4ad5fa26f3877f3a66e684618025))

## [1.27.2](https://github.com/adobe/aem-sidekick/compare/v1.27.1...v1.27.2) (2024-06-24)


### Bug Fixes

* sidekick no longer opening in dev ([#194](https://github.com/adobe/aem-sidekick/issues/194)) ([1c779e2](https://github.com/adobe/aem-sidekick/commit/1c779e2a1d4c852c5f9488fbbcaca855cb80472e))

## [1.27.1](https://github.com/adobe/aem-sidekick/compare/v1.27.0...v1.27.1) (2024-06-20)


### Bug Fixes

* delete/unpublish claim source document is missing ([#187](https://github.com/adobe/aem-sidekick/issues/187)) ([0842079](https://github.com/adobe/aem-sidekick/commit/0842079a8e201ebb4976b319d9c6d4cfebf8cf78))
* don't drop project name from share settings ([#188](https://github.com/adobe/aem-sidekick/issues/188)) ([361bb40](https://github.com/adobe/aem-sidekick/commit/361bb40094f38e31558f22e7fbe097d225d8233d))
* tab order and other UI tweaks ([#182](https://github.com/adobe/aem-sidekick/issues/182)) ([71a2d8a](https://github.com/adobe/aem-sidekick/commit/71a2d8ad7cbbe19721a84f2699a765d6121697b0))

# [1.27.0](https://github.com/adobe/aem-sidekick/compare/v1.26.2...v1.27.0) (2024-06-18)


### Bug Fixes

* don't call checkTab if sidekick hidden from ui ([#180](https://github.com/adobe/aem-sidekick/issues/180)) ([15914fa](https://github.com/adobe/aem-sidekick/commit/15914fa099305a6ab469a31024d4495d69e0ea8a))


### Features

* bulk operations ([#152](https://github.com/adobe/aem-sidekick/issues/152)) ([dcc5ef1](https://github.com/adobe/aem-sidekick/commit/dcc5ef1eca73b2bec1020866bd6762262e78cfc9))

## [1.26.2](https://github.com/adobe/aem-sidekick/compare/v1.26.1...v1.26.2) (2024-06-11)


### Bug Fixes

* don't build background and content script ([#178](https://github.com/adobe/aem-sidekick/issues/178)) ([2b0b118](https://github.com/adobe/aem-sidekick/commit/2b0b1180c07eb9b3da7fbc3fcc9b1fd96a6beaa5))

## [1.26.1](https://github.com/adobe/aem-sidekick/compare/v1.26.0...v1.26.1) (2024-06-10)


### Bug Fixes

* build and zip extension after background script ([#177](https://github.com/adobe/aem-sidekick/issues/177)) ([3a4a205](https://github.com/adobe/aem-sidekick/commit/3a4a20517c1bbfbbfa4d0b0088fe1215703f2138))

# [1.26.0](https://github.com/adobe/aem-sidekick/compare/v1.25.1...v1.26.0) (2024-06-10)


### Features

* package the rum enhancer ([#167](https://github.com/adobe/aem-sidekick/issues/167)) ([993b3bc](https://github.com/adobe/aem-sidekick/commit/993b3bc3644afe1d96a8b7e7f5e363d812341950))

## [1.25.1](https://github.com/adobe/aem-sidekick/compare/v1.25.0...v1.25.1) (2024-06-07)


### Bug Fixes

* validate session ([#168](https://github.com/adobe/aem-sidekick/issues/168)) ([df4e43f](https://github.com/adobe/aem-sidekick/commit/df4e43fecb6e873761814cb64c93e3bba0a9077c))

# [1.25.0](https://github.com/adobe/aem-sidekick/compare/v1.24.0...v1.25.0) (2024-06-04)


### Features

* sidekick menu ([#155](https://github.com/adobe/aem-sidekick/issues/155)) ([f8fa698](https://github.com/adobe/aem-sidekick/commit/f8fa69851a63bcee8ed31ba3263293bf1bdf7cfd))

# [1.24.0](https://github.com/adobe/aem-sidekick/compare/v1.23.2...v1.24.0) (2024-05-30)


### Features

* add project should fetch from config.json ([#157](https://github.com/adobe/aem-sidekick/issues/157)) ([f095ccc](https://github.com/adobe/aem-sidekick/commit/f095cccf8749467f36186eba14830e694ccd23be))

## [1.23.2](https://github.com/adobe/aem-sidekick/compare/v1.23.1...v1.23.2) (2024-05-28)


### Bug Fixes

* design updates ([#154](https://github.com/adobe/aem-sidekick/issues/154)) ([db8e3b9](https://github.com/adobe/aem-sidekick/commit/db8e3b9578d6863f2da8aaf8069e89b12db3a9cb))

## [1.23.1](https://github.com/adobe/aem-sidekick/compare/v1.23.0...v1.23.1) (2024-05-27)


### Bug Fixes

* improve built time in dev mode ([#153](https://github.com/adobe/aem-sidekick/issues/153)) ([0b53c60](https://github.com/adobe/aem-sidekick/commit/0b53c60079017edc6fb1cc2e36f5ed1ca126c970))

# [1.23.0](https://github.com/adobe/aem-sidekick/compare/v1.22.2...v1.23.0) (2024-05-27)


### Features

* centralized admin calls and error handling ([#139](https://github.com/adobe/aem-sidekick/issues/139)) ([57af9d6](https://github.com/adobe/aem-sidekick/commit/57af9d6d4820d5bb53f3efc495e6a4c43de5dc89))

## [1.22.2](https://github.com/adobe/aem-sidekick/compare/v1.22.1...v1.22.2) (2024-05-21)


### Bug Fixes

* change build order ([#143](https://github.com/adobe/aem-sidekick/issues/143)) ([fbf9656](https://github.com/adobe/aem-sidekick/commit/fbf9656ac50ee1b217abcd391e98ed78169d8dea))

## [1.22.1](https://github.com/adobe/aem-sidekick/compare/v1.22.0...v1.22.1) (2024-05-16)


### Bug Fixes

* improve content source detection in environment switcher ([#142](https://github.com/adobe/aem-sidekick/issues/142)) ([27e0a3b](https://github.com/adobe/aem-sidekick/commit/27e0a3bc9250391f86a4d83c1358015806f06c47))

# [1.22.0](https://github.com/adobe/aem-sidekick/compare/v1.21.2...v1.22.0) (2024-05-07)


### Features

* load local resources in dev mode ([#135](https://github.com/adobe/aem-sidekick/issues/135)) ([a4abdd4](https://github.com/adobe/aem-sidekick/commit/a4abdd41efda0998b62908fae5334b1a28af7a13))

## [1.21.2](https://github.com/adobe/aem-sidekick/compare/v1.21.1...v1.21.2) (2024-05-02)


### Bug Fixes

* ignore new spectrum packages in renovate ([#133](https://github.com/adobe/aem-sidekick/issues/133)) ([39b8e4c](https://github.com/adobe/aem-sidekick/commit/39b8e4c5e8b19fb9dd20fc9a55e485e0363fbee1))

## [1.21.1](https://github.com/adobe/aem-sidekick/compare/v1.21.0...v1.21.1) (2024-05-01)


### Bug Fixes

* move view-doc-source and fix json view ([#131](https://github.com/adobe/aem-sidekick/issues/131)) ([0947ba3](https://github.com/adobe/aem-sidekick/commit/0947ba36a22300116bc4f347896e7d6ba6fc2577))

# [1.21.0](https://github.com/adobe/aem-sidekick/compare/v1.20.3...v1.21.0) (2024-04-30)


### Features

* plugin menu and adaptable width ([#129](https://github.com/adobe/aem-sidekick/issues/129)) ([602c8be](https://github.com/adobe/aem-sidekick/commit/602c8be3a2412bda1d0e09e21c93c73c163346ae))

## [1.20.3](https://github.com/adobe/aem-sidekick/compare/v1.20.2...v1.20.3) (2024-04-27)


### Bug Fixes

* toast when activating config, improve tests ([#126](https://github.com/adobe/aem-sidekick/issues/126)) ([4551c33](https://github.com/adobe/aem-sidekick/commit/4551c33683e810fb4db51dfefeb831596aaf5cae))

## [1.20.2](https://github.com/adobe/aem-sidekick/compare/v1.20.1...v1.20.2) (2024-04-27)


### Bug Fixes

* don't load content script when hidden ([#125](https://github.com/adobe/aem-sidekick/issues/125)) ([68bbf3d](https://github.com/adobe/aem-sidekick/commit/68bbf3dbf454d68dae797d8d9c4a5e4bbbd297e3))

## [1.20.1](https://github.com/adobe/aem-sidekick/compare/v1.20.0...v1.20.1) (2024-04-26)


### Bug Fixes

* palette styling ([#124](https://github.com/adobe/aem-sidekick/issues/124)) ([3084c4d](https://github.com/adobe/aem-sidekick/commit/3084c4dd0a5c95fd206fc083326f42851ed45b9b))

# [1.20.0](https://github.com/adobe/aem-sidekick/compare/v1.19.0...v1.20.0) (2024-04-25)


### Bug Fixes

* remove singleton and add new test framework ([#119](https://github.com/adobe/aem-sidekick/issues/119)) ([1e32e23](https://github.com/adobe/aem-sidekick/commit/1e32e23641efee796079ca2b9a08587b134d50d2))


### Features

* **context-menu:** remove open preview option ([#118](https://github.com/adobe/aem-sidekick/issues/118)) ([3464ec1](https://github.com/adobe/aem-sidekick/commit/3464ec1efd396d6d0c5168bf3e8c9579c221b15d)), closes [#115](https://github.com/adobe/aem-sidekick/issues/115) [#114](https://github.com/adobe/aem-sidekick/issues/114) [#114](https://github.com/adobe/aem-sidekick/issues/114) [#85](https://github.com/adobe/aem-sidekick/issues/85) [#85](https://github.com/adobe/aem-sidekick/issues/85) [#116](https://github.com/adobe/aem-sidekick/issues/116) [#116](https://github.com/adobe/aem-sidekick/issues/116)
* Loading in action-bar ([#120](https://github.com/adobe/aem-sidekick/issues/120)) ([a546a5d](https://github.com/adobe/aem-sidekick/commit/a546a5d7201189b9c56cb576b7459e23401839a3))

# [1.19.0](https://github.com/adobe/aem-sidekick/compare/v1.18.0...v1.19.0) (2024-04-18)


### Features

* move sharepoint edit info call from service worker to tab ([#116](https://github.com/adobe/aem-sidekick/issues/116)) ([d342faf](https://github.com/adobe/aem-sidekick/commit/d342fafddd6bd0072ecbb7f0733f1a0186535b47))

# [1.18.0](https://github.com/adobe/aem-sidekick/compare/v1.17.0...v1.18.0) (2024-04-18)


### Features

* RUM data collection for context menu items ([#85](https://github.com/adobe/aem-sidekick/issues/85)) ([ed446be](https://github.com/adobe/aem-sidekick/commit/ed446be478c537cc71d9add6b9bfdcc75522957e))

# [1.17.0](https://github.com/adobe/aem-sidekick/compare/v1.16.0...v1.17.0) (2024-04-18)


### Features

* reuse auth token within the same org ([#114](https://github.com/adobe/aem-sidekick/issues/114)) ([a5cae3c](https://github.com/adobe/aem-sidekick/commit/a5cae3cc4fec07373585ac84fce6bc549a0f83b1))

# [1.16.0](https://github.com/adobe/aem-sidekick/compare/v1.15.0...v1.16.0) (2024-04-13)


### Bug Fixes

* ui tweaks ([#106](https://github.com/adobe/aem-sidekick/issues/106)) ([9099086](https://github.com/adobe/aem-sidekick/commit/909908674205a26914363f53149b6f81c1f2ce97))


### Features

* plugin menu ([#105](https://github.com/adobe/aem-sidekick/issues/105)) ([5dab7fb](https://github.com/adobe/aem-sidekick/commit/5dab7fb73efa6d35bc1dd2da654350be578e75ef))

# [1.15.0](https://github.com/adobe/aem-sidekick/compare/v1.14.0...v1.15.0) (2024-03-27)


### Features

* Custom JSON view ([#84](https://github.com/adobe/aem-sidekick/issues/84)) ([ce525c1](https://github.com/adobe/aem-sidekick/commit/ce525c102ac387663af6e6f6847bf600e426302f))
* support development environment in switcher ([#90](https://github.com/adobe/aem-sidekick/issues/90)) ([7009ea2](https://github.com/adobe/aem-sidekick/commit/7009ea28285f488417a2f8d03f20314ab6eb9b86))

# [1.14.0](https://github.com/adobe/aem-sidekick/compare/v1.13.0...v1.14.0) (2024-3-20)


### Features

* delete plugin ([#102](https://github.com/adobe/aem-sidekick/issues/102)) ([4bde261](https://github.com/adobe/aem-sidekick/commit/4bde261c6dfd5d63c73de55bdea5ab357fff62c3))
* unpublish plugin ([#103](https://github.com/adobe/aem-sidekick/issues/103)) ([1ea5023](https://github.com/adobe/aem-sidekick/commit/1ea502312ea69453661da445f7542c12504af11d))

# [1.13.0](https://github.com/adobe/aem-sidekick/compare/v1.12.0...v1.13.0) (2024-3-16)


### Features

* rework modals and toast + destructive modal support ([#96](https://github.com/adobe/aem-sidekick/issues/96)) ([20ef535](https://github.com/adobe/aem-sidekick/commit/20ef5352dc63097d6d2217ef0ffc02648c05414a))

# [1.12.0](https://github.com/adobe/aem-sidekick/compare/v1.11.0...v1.12.0) (2024-3-16)


### Bug Fixes

* url cache entry expiry always in the past ([75f4f30](https://github.com/adobe/aem-sidekick/commit/75f4f30ea50d4ab7ef068b6a52d066555bc5fba8))


### Features

* pinned plugins ([#89](https://github.com/adobe/aem-sidekick/issues/89)) ([467adad](https://github.com/adobe/aem-sidekick/commit/467adad2f67c833a1d773886879c66b1ecb22426))

# [1.11.0](https://github.com/adobe/aem-sidekick/compare/v1.10.0...v1.11.0) (2024-3-14)


### Bug Fixes

* reentry injects a new sidekick every time ([4a56118](https://github.com/adobe/aem-sidekick/commit/4a56118b99a132aac212e330656168dd7b4d28e0))


### Features

* delete and unpublish API ([26f661b](https://github.com/adobe/aem-sidekick/commit/26f661b96a30d7a8acbf17c1c1360053c2803fe3))

# [1.10.0](https://github.com/adobe/aem-sidekick/compare/v1.9.0...v1.10.0) (2024-3-13)


### Bug Fixes

* remove commented styles ([e2b4523](https://github.com/adobe/aem-sidekick/commit/e2b452330d8e579f4f7042187301a124bc5d8f6a))


### Features

* spectrum 2 styling ([7e9f40a](https://github.com/adobe/aem-sidekick/commit/7e9f40a6718283ee9c2482c39b574ab130fa7cb4))

# [1.9.0](https://github.com/adobe/aem-sidekick/compare/v1.8.0...v1.9.0) (2024-3-10)


### Bug Fixes

* address comments ([2b42e57](https://github.com/adobe/aem-sidekick/commit/2b42e571ee0687ace04e884f9003a9a21741c9c4))
* adjust auth'd ux + tests ([629b926](https://github.com/adobe/aem-sidekick/commit/629b9268c24cf26952933278d177abbcaf0ebea8))
* another attempt to fix flaky preview -> live ([0019a51](https://github.com/adobe/aem-sidekick/commit/0019a51859b0ec840831e2bced62b7058c067b41))
* assume folder if sharepoint url without query param ([b11b91b](https://github.com/adobe/aem-sidekick/commit/b11b91b1f2fafa5a9f17c8dc190817a51c39ffba))
* attempt to fix previewing from sharepoint editor test ([3238908](https://github.com/adobe/aem-sidekick/commit/3238908deb5a39a1f3b7be4c28146e78c21f6a48))
* bump codecov version ([c3c9f49](https://github.com/adobe/aem-sidekick/commit/c3c9f492b08f49755ae6e231a9c7ab232b87b187))
* cleanup ([202d843](https://github.com/adobe/aem-sidekick/commit/202d843b212c7f7a4cbc4a4dd7d5c68e9db920bc))
* container button color in light mode ([82f5288](https://github.com/adobe/aem-sidekick/commit/82f5288339e31a05ef3f6c8dadf87955ce1537f3))
* **deps:** update external fixes ([c7c4a4b](https://github.com/adobe/aem-sidekick/commit/c7c4a4bdc092be9b7a70c7ba4cd648a867545a59))
* first login tests ([39ff039](https://github.com/adobe/aem-sidekick/commit/39ff039b09613a39dd08706ba65da35cae27d927))
* fix not authorized test ([346f763](https://github.com/adobe/aem-sidekick/commit/346f7639d5f4ccfca1f4a2440f115935cd655c5c))
* flaky test ([5ca55f8](https://github.com/adobe/aem-sidekick/commit/5ca55f8f405a9a884cfca8aa5e2b4e393a801751))
* increase waitUntil timeout on preview -> live envSwitch ([c988925](https://github.com/adobe/aem-sidekick/commit/c988925b80a5638204ca90b08a843ab1b37979f4))
* more tests ([a43f1c1](https://github.com/adobe/aem-sidekick/commit/a43f1c1bf3e214ed5fd3f418f60bc4aa6918b53a))
* more tests ([8203c7a](https://github.com/adobe/aem-sidekick/commit/8203c7a7144986e0bbdc5a94f10dab322945e913))
* newline at end ([d15571f](https://github.com/adobe/aem-sidekick/commit/d15571f08c9b93015080ba242df55612268c90c9))
* open edit in new tab, fix keyboard hold ([17fce3f](https://github.com/adobe/aem-sidekick/commit/17fce3fa09791ff031cf24e9c078f67d41d57bee))
* rename defaultPlugin to corePlugin ([8f5b8e8](https://github.com/adobe/aem-sidekick/commit/8f5b8e89687f93ba9061382fe82a183a8d855b00))
* reset swc package versions and ignore in renovate ([0175877](https://github.com/adobe/aem-sidekick/commit/0175877b5d29e58a0e5509314bc51cefbb1ffc57))
* switchEnv test ([3a367d4](https://github.com/adobe/aem-sidekick/commit/3a367d4a2878006fead7c94a91c75c1648e75565))
* switchEnv test ([3c12ad9](https://github.com/adobe/aem-sidekick/commit/3c12ad9f5b71983d27210630debd1f24f77790f3))
* test coverage ([2ca1e42](https://github.com/adobe/aem-sidekick/commit/2ca1e4230f1899916eea747d27d56ad1b30fddae))
* use sinon sandbox ([879a894](https://github.com/adobe/aem-sidekick/commit/879a89473bca9be2bddf1552a8625d565198abe7))
* validate session, other tweaks + custom icons ([cb63c54](https://github.com/adobe/aem-sidekick/commit/cb63c545a0c1f792e4ae61345f40734c62625a04))
* validateSession test ([8865286](https://github.com/adobe/aem-sidekick/commit/886528675f40d120a872f00693a29cec4d0c8e37))
* version update for other packages ([a33d768](https://github.com/adobe/aem-sidekick/commit/a33d768d3926ace962220d04a39380928d5f729d))


### Features

* login/logout support ([2ad3293](https://github.com/adobe/aem-sidekick/commit/2ad329394b2c29a3d818f5e5444d3d34707d115d))

# [1.8.0](https://github.com/adobe/aem-sidekick/compare/v1.7.0...v1.8.0) (2024-2-8)


### Features

* reload plugin ([59dac79](https://github.com/adobe/aem-sidekick/commit/59dac79d5b2f9f2e860e65d756b3f8708723a24e))

# [1.7.0](https://github.com/adobe/aem-sidekick/compare/v1.6.2...v1.7.0) (2024-2-7)


### Bug Fixes

* backward compatibility ([f82adc4](https://github.com/adobe/aem-sidekick/commit/f82adc4c7d6d080c90cab19bdafd2389e5c45b31))


### Features

* view doc source ([dc6e545](https://github.com/adobe/aem-sidekick/commit/dc6e54522f2269a8db5d09f6ccfc26b20994e4c8))

## [1.6.2](https://github.com/adobe/aem-sidekick/compare/v1.6.1...v1.6.2) (2024-2-2)


### Bug Fixes

* add publish tests ([28a8889](https://github.com/adobe/aem-sidekick/commit/28a8889f139f7e6f5ed8db8292e800c1af252702))
* attempt to fix restore ([446c986](https://github.com/adobe/aem-sidekick/commit/446c986e5ad45a9e671ce04c0c179e7adab78b62))
* cleanup mocha tests ([c008c66](https://github.com/adobe/aem-sidekick/commit/c008c667f4d7e16c20c004a17777540ed3bce946))
* move preview tests out of wtr ([feb37d1](https://github.com/adobe/aem-sidekick/commit/feb37d1164c90796970daafe69bdcb8d51b0e603))
* move publish tests out of wtr directory ([93379ed](https://github.com/adobe/aem-sidekick/commit/93379ed27892639144cadd8356cb388a4b8dec68))
* move tests into root test directory ([34670e5](https://github.com/adobe/aem-sidekick/commit/34670e59f1df8aeeb689709f40dc5e05a07340cc))
* typedef import path ([9d50062](https://github.com/adobe/aem-sidekick/commit/9d500629476a84b726358fc4ce55366e44ef0074))

## [1.6.1](https://github.com/adobe/aem-sidekick/compare/v1.6.0...v1.6.1) (2024-2-2)


### Bug Fixes

* abstract window.location.reload for testing ([bfe873b](https://github.com/adobe/aem-sidekick/commit/bfe873b2d088b615c1303ee7f1a853b0429ce00a))
* call click method instead of event dispatching ([3bdc760](https://github.com/adobe/aem-sidekick/commit/3bdc760a20ad98d31aba30f31801af4c98d69e51))
* ignore window.location.reload wrapper in appstore ([61d4eb3](https://github.com/adobe/aem-sidekick/commit/61d4eb394a5586db7f6d701b582c98ae41808b42))
* preview plugin tests ([5eb3599](https://github.com/adobe/aem-sidekick/commit/5eb3599ee0f1f49d74677f2c6380075bc868e67f))
* support disabled state in core plugins ([7948635](https://github.com/adobe/aem-sidekick/commit/7948635a3a760e6571cc0d637c5763dec45a9c5e))
* update and updatePreview coverage in appStore ([ed4ae28](https://github.com/adobe/aem-sidekick/commit/ed4ae287e391cfc6d3399e1d6e2b90fa08fda9b7))
* update test fixtures to include payloads for gdrive and sharepoint ([b51fe2f](https://github.com/adobe/aem-sidekick/commit/b51fe2fd858214d10231cf7d888567f0bdcc437c))

# [1.6.0](https://github.com/adobe/aem-sidekick/compare/v1.5.3...v1.6.0) (2024-1-29)


### Features

* tweak env switcher ([aad88ee](https://github.com/adobe/aem-sidekick/commit/aad88eed0ed4c5d36cad2e7025f68c5a0072126c))

## [1.5.3](https://github.com/adobe/aem-sidekick/compare/v1.5.2...v1.5.3) (2024-1-27)


### Bug Fixes

* add and use i18n helper function on appStore ([06bb150](https://github.com/adobe/aem-sidekick/commit/06bb150cb7ae2f21758fcbcbfb40e58d2ee572c6))

## [1.5.2](https://github.com/adobe/aem-sidekick/compare/v1.5.1...v1.5.2) (2024-1-26)


### Bug Fixes

* clean up comments ([abd2c3e](https://github.com/adobe/aem-sidekick/commit/abd2c3e650d33630ed0e777cf961b6adbcfff882))
* env switcher styling ([f5f8bdd](https://github.com/adobe/aem-sidekick/commit/f5f8bdd208d7511430267da19d78ae2f00edee02))
* rename inner, isInner, outer and isOuter ([f7be854](https://github.com/adobe/aem-sidekick/commit/f7be85459cecf0fa0ec04b3fea592e344fe137bd))
* rework environment mocks, organize fixtures and mocks ([5ccd9d8](https://github.com/adobe/aem-sidekick/commit/5ccd9d8797a69fd153926cd891d2e8a29daa6d77))

## [1.5.1](https://github.com/adobe/aem-sidekick/compare/v1.5.0...v1.5.1) (2024-1-25)


### Bug Fixes

* add coverage for pallette container ([ebdca74](https://github.com/adobe/aem-sidekick/commit/ebdca74a0afe8961dedfebe5ac668e5a4bb1c0d8))
* cleanup ([71c6c93](https://github.com/adobe/aem-sidekick/commit/71c6c930d15c4ab0d5faee6b463966a8ea6a2287))
* remove overridden SWC from coverage ([6c4e977](https://github.com/adobe/aem-sidekick/commit/6c4e9771d3797008492a93e43f44952be2ad3cc1))
* utils coverage ([9e60cfe](https://github.com/adobe/aem-sidekick/commit/9e60cfe9b4ab53addcf75c238baceb5a16a57752))

# [1.5.0](https://github.com/adobe/aem-sidekick/compare/v1.4.0...v1.5.0) (2024-1-24)


### Bug Fixes

* initial plugin-action-bar tests ([71ff365](https://github.com/adobe/aem-sidekick/commit/71ff3652b826a7842ba0643837551d43a793231a))
* more coverage ([5835863](https://github.com/adobe/aem-sidekick/commit/5835863fe5afc2b186fa9ea517c051c603664220))
* more test coverage ([fd8ce0e](https://github.com/adobe/aem-sidekick/commit/fd8ce0e53831a30c58aff75b0401c918189c8203))
* switch to svg ([255fc88](https://github.com/adobe/aem-sidekick/commit/255fc88f954f56a4fbf18432a64a08e76eb80fa6))


### Features

* add adobe logo to action-bar ([31ec55f](https://github.com/adobe/aem-sidekick/commit/31ec55fa9edc9e94b2657ee0ca4e208e45587add))

# [1.4.0](https://github.com/adobe/aem-sidekick/compare/v1.3.0...v1.4.0) (2024-1-19)


### Bug Fixes

* a11y issues ([d0cd59c](https://github.com/adobe/aem-sidekick/commit/d0cd59c907925e1251ac53fa45705ea15692a1a2))
* a11y issues ([daa20a1](https://github.com/adobe/aem-sidekick/commit/daa20a1cdd7289faef7ed0f006450bac4807ca7c))
* add condition to firing custom events ([880159b](https://github.com/adobe/aem-sidekick/commit/880159b9cee5c5a78f43f5cd756aab81f4156f13))
* ignore .vscode directory ([37cfc99](https://github.com/adobe/aem-sidekick/commit/37cfc990a719d7fd93c3b299bff1bb856de9f65f))
* move to inline styles for components with few styles ([69e7711](https://github.com/adobe/aem-sidekick/commit/69e7711268db327e8337f982c6d3f353a3dc09b1))
* remove some unused types ([91054ee](https://github.com/adobe/aem-sidekick/commit/91054ee154d194a3a24db7b542c8017d550ed020))
* shared action bar ([c8b5914](https://github.com/adobe/aem-sidekick/commit/c8b591468337f727023052106e6f3968fa8c62eb))
* types and unused code ([033d196](https://github.com/adobe/aem-sidekick/commit/033d19620a60d47da62af5048c7fb30aa17e67da))
* update package.lock ([5eba585](https://github.com/adobe/aem-sidekick/commit/5eba585b9ecbb55af91f110ff8fd13e46e46b1c9))


### Features

* core plugin support ([70bbf5f](https://github.com/adobe/aem-sidekick/commit/70bbf5f7ca28b125d6cb5153c28cb2a9d427ca1f))
* custom plugins and palette support ([39592e6](https://github.com/adobe/aem-sidekick/commit/39592e6a09987bf58dee7ce9324127a5f7b86ae2))

# [1.3.0](https://github.com/adobe/aem-sidekick/compare/v1.2.0...v1.3.0) (2024-1-16)


### Bug Fixes

* add test coverage ([69f4722](https://github.com/adobe/aem-sidekick/commit/69f472237cf9b01d9af1ce6017c206bf91f6ce1f))
* ignore theme change in coverage ([1550a5b](https://github.com/adobe/aem-sidekick/commit/1550a5b81bf2e8c2d48468c1b26d418d232ca43c))
* remove log and query ([f20e374](https://github.com/adobe/aem-sidekick/commit/f20e374dfd26f90f3b27be8ed4037982b9edc0c0))
* remove used log ([9e1bedd](https://github.com/adobe/aem-sidekick/commit/9e1bedd5063a6290938f8281928b3328b0e60088))


### Features

* initial project-picker ([37b53a1](https://github.com/adobe/aem-sidekick/commit/37b53a1ab203c2a0f907db2fc760d4f5d0db946c))

# [1.2.0](https://github.com/adobe/aem-sidekick/compare/v1.1.0...v1.2.0) (2024-1-16)


### Bug Fixes

* runtime error ([f550b8c](https://github.com/adobe/aem-sidekick/commit/f550b8ccdd2247b32ddf2e4d441b172c808dec9f))


### Features

* update icon based on state ([7a051ce](https://github.com/adobe/aem-sidekick/commit/7a051ced57920173cb1891ed9fc27a5130a11044))

# [1.1.0](https://github.com/adobe/aem-sidekick/compare/v1.0.0...v1.1.0) (2024-1-15)


### Bug Fixes

* detect sharepoint folder URL with RootFolder param ([d4f62e5](https://github.com/adobe/aem-sidekick/commit/d4f62e501a09beae6da9f43d717cedf99b95f8c5))


### Features

* logging ([4cde398](https://github.com/adobe/aem-sidekick/commit/4cde398f7dd34f231d957544d16ab3209adbd981))

# 1.0.0 (2024-1-13)


### Bug Fixes

* access chrome from window ([5288e5a](https://github.com/adobe/aem-sidekick/commit/5288e5a273dea8646ce7120a68ed29deabb6a18c))
* add chrome types ([f59ad11](https://github.com/adobe/aem-sidekick/commit/f59ad114f35d5afcc85767c28c1817e5a8efb25d))
* add further testing support ([158c8f6](https://github.com/adobe/aem-sidekick/commit/158c8f6d2a5e2dd488bf6df1ce244cd98ba82a15))
* add recommended extensions ([2aee760](https://github.com/adobe/aem-sidekick/commit/2aee7609acb937fb80df1b12f9a3a8cea3a92885))
* add type checking and external stylesheets ([223bc32](https://github.com/adobe/aem-sidekick/commit/223bc32aa4c099bb97fcc3ad0f8957ed73a8d124))
* add typedefs ([54dba3f](https://github.com/adobe/aem-sidekick/commit/54dba3f8ac095ecdc251e6f8d2806164435573a9))
* address comments ([598cd5a](https://github.com/adobe/aem-sidekick/commit/598cd5ac2de1bfe07017d6c43e2980233ee324d3))
* cleanup ([c2b8825](https://github.com/adobe/aem-sidekick/commit/c2b88259f72e9be87c4e347d0a1422427a99528e))
* cleanup jsdocs ([d2930f3](https://github.com/adobe/aem-sidekick/commit/d2930f30a5c35ae4c95317fc6923e27d01f8babb))
* cleanup state ([bdcdfd6](https://github.com/adobe/aem-sidekick/commit/bdcdfd6415f26d0753c6762162d13788673ad27b))
* context loading and helper utils ([49dafb2](https://github.com/adobe/aem-sidekick/commit/49dafb2be402932d04203a2ae8a1a546e91528be))
* continued types work + fix tests ([bb8f6fa](https://github.com/adobe/aem-sidekick/commit/bb8f6fac66add13c981ea0909ab1f4123851a039))
* coverage ([4b9e767](https://github.com/adobe/aem-sidekick/commit/4b9e767bf83c02682033e7d19bdfcf955f0b40e1))
* dark icon, new app name ([7dd9cfd](https://github.com/adobe/aem-sidekick/commit/7dd9cfdb122f058745444f705458a2bf5070d8ed))
* decorate support, litmobx ([4dd88b8](https://github.com/adobe/aem-sidekick/commit/4dd88b88fe3be973ae81ed2a34d718d5b333409d))
* **deps:** update dependency @adobe/lit-mobx to v2.2.2 ([5f4a842](https://github.com/adobe/aem-sidekick/commit/5f4a842527f2b852dd8df9b1877a378a0f1f8879))
* **deps:** update external fixes ([2005455](https://github.com/adobe/aem-sidekick/commit/2005455f6c0329959c531356b5f9baa34400f576))
* **deps:** update external fixes ([ae55ffe](https://github.com/adobe/aem-sidekick/commit/ae55ffec8da2e0b0f0eca8f0fcd52fd4810e9139))
* **deps:** update external fixes ([aa22acf](https://github.com/adobe/aem-sidekick/commit/aa22acfbdfc15139d1235c3573b7e34d96f8fa14))
* don't try and format string template literals ([31248a0](https://github.com/adobe/aem-sidekick/commit/31248a004517bf6f438731a039e4fcfb6b0dbbb1))
* explicitly add RequestInit type for options ([e211caf](https://github.com/adobe/aem-sidekick/commit/e211cafe19a448b2719d5034be7d3059c55765ba))
* fix `build:watch` using chokidar ([d215fa8](https://github.com/adobe/aem-sidekick/commit/d215fa8042052aa973eacf3b89335fbf784abeee))
* glob ([2458b88](https://github.com/adobe/aem-sidekick/commit/2458b884edea61314c1465a2aaea59ffe141bb99))
* global types definition ([f876f9a](https://github.com/adobe/aem-sidekick/commit/f876f9a92fbbe2822dd63286648a0f42b179c3df))
* ignore theme switching event in coverage ([45d5f87](https://github.com/adobe/aem-sidekick/commit/45d5f8723a0e24bedd0cdd6a2099277122da8a57))
* ignore untestable prefers-color-scheme ([a0bdd6b](https://github.com/adobe/aem-sidekick/commit/a0bdd6b53918f5483d1bce8a0d47923f532e17aa))
* initial decorators support ([b25be85](https://github.com/adobe/aem-sidekick/commit/b25be85cb910bcb45eb9875f8a01b38ab14d9ca1))
* initialize sidekick with config ([7ae97c9](https://github.com/adobe/aem-sidekick/commit/7ae97c95495a54693ed4ca380c97b3815b1a10a1))
* just analyze aem-sidekick.js ([a0c176b](https://github.com/adobe/aem-sidekick/commit/a0c176b666524cda708a01ddfe7b8324addf944e))
* lint ([65290df](https://github.com/adobe/aem-sidekick/commit/65290df36ff904c6101cf49865b0426863d5e26d))
* listen for color scheme changes ([b2f842a](https://github.com/adobe/aem-sidekick/commit/b2f842a02f5d43b80308503e532df60beae61b31))
* loading sidekick from content.js ([96f4368](https://github.com/adobe/aem-sidekick/commit/96f4368d3025180667cbb68883b0736653d1aae6))
* missing process.env when running tests ([da20f8b](https://github.com/adobe/aem-sidekick/commit/da20f8b2510c446014dfae86d83a79c0c316c0ec))
* more loadContext tests ([9f7fcd2](https://github.com/adobe/aem-sidekick/commit/9f7fcd28aa5759fce124fef9eae262e1bf9ee928))
* more typedef updates ([930071f](https://github.com/adobe/aem-sidekick/commit/930071f889685731c686d5f3bcc1b64c0c8fc5c0))
* move action-bar into folder ([364e620](https://github.com/adobe/aem-sidekick/commit/364e620e47e5473a969fe0d0d693e0a803c2619c))
* re-entry check ([8e2cf76](https://github.com/adobe/aem-sidekick/commit/8e2cf7699fdd11e1ad8e8688d076a5b3c16f2ef4))
* remove @types/chrome ([b42c46c](https://github.com/adobe/aem-sidekick/commit/b42c46c5de4bd56c7edf8ff919ff8a3780700763))
* remove access of chrome via window ([3cc284d](https://github.com/adobe/aem-sidekick/commit/3cc284de747de058d20914339767ba295bcc9729))
* remove chrome path ([c7149cf](https://github.com/adobe/aem-sidekick/commit/c7149cf85f39a513bb96dd03f947e8ebb7e9a884))
* remove config from properties, rename AEMSidekick ([fd39f3f](https://github.com/adobe/aem-sidekick/commit/fd39f3f6bfa5c8490ef4518243d4d12bf5336100))
* remove console statement ([b214111](https://github.com/adobe/aem-sidekick/commit/b2141112f731089cb3f73be64dcd3f9a1647f478))
* remove example state, left just an empty app state for now ([55f9b05](https://github.com/adobe/aem-sidekick/commit/55f9b05d0ee34ed4bbf0d8d0d72fe2e1d77ec272))
* remove reactionDisposer ([3ad8d2f](https://github.com/adobe/aem-sidekick/commit/3ad8d2f71357a13c420d5db77172a81ebf5195e6))
* remove replace existing ([771e59f](https://github.com/adobe/aem-sidekick/commit/771e59ff4fc1256d555c8507fae3fa2a59cd563c))
* remove types not related to this PR ([5fbcd25](https://github.com/adobe/aem-sidekick/commit/5fbcd2525bc7de245986c2d0ec33c93457e876b8))
* requested changes ([4e414fc](https://github.com/adobe/aem-sidekick/commit/4e414fc9dd138b1f25cff5671d86b21c1b2e0200))
* test coverage ([25806ff](https://github.com/adobe/aem-sidekick/commit/25806ff3678cc75bb5338ccae6b35523bbd7a0a6))
* test coverage ([4694571](https://github.com/adobe/aem-sidekick/commit/4694571bc6b2f49cf6fadcc831d94c97d658e55c))
* tests ([d181441](https://github.com/adobe/aem-sidekick/commit/d181441bbb39949b4f493e71907fd536a5791c61))
* try replacing chrome ([17be391](https://github.com/adobe/aem-sidekick/commit/17be3918aef483d94caf55bec99b913ebc08b1ad))
* update chrome types version ([c7dfefd](https://github.com/adobe/aem-sidekick/commit/c7dfefd745cf978b7359f054643a7ff86a74c73a))
* update rollup, remove sourcemaps plugin ([e43d9cd](https://github.com/adobe/aem-sidekick/commit/e43d9cd89766ed258eae0b712d36f4ef6681fd90))
* update swc version ([501a565](https://github.com/adobe/aem-sidekick/commit/501a5653a669b6a4e3ac5cadb90b001beeb96dba))
* update typedefs ([2998093](https://github.com/adobe/aem-sidekick/commit/299809355a606fa8fcca2f92ddf82334e318cf14))
* use chrome.runtime.getURL in content.js ([c3b4607](https://github.com/adobe/aem-sidekick/commit/c3b460760a72a67379dd85b2a8191b61d43f7d25))


### Features

* add decorators example ([f027c3e](https://github.com/adobe/aem-sidekick/commit/f027c3e300bd958a03d99ef90f069cb927387dea))
* add initial configuration for lit, spectrum and rollup ([c4be34d](https://github.com/adobe/aem-sidekick/commit/c4be34dc274977cd9ed59c5324b7c9d50530ebec))
* add state management example ([b8432b0](https://github.com/adobe/aem-sidekick/commit/b8432b0c069300eec1ac3ae4004e4463385375c3))
* auth handling ([#11](https://github.com/adobe/aem-sidekick/issues/11)), external actions ([#12](https://github.com/adobe/aem-sidekick/issues/12)) ([953a58c](https://github.com/adobe/aem-sidekick/commit/953a58ceb28c1a42632949174f98be9d02b98606))
* check tab and toogle sidekick ([b7a3cea](https://github.com/adobe/aem-sidekick/commit/b7a3cea4110e1acc0a4b37d15be836510238830b))
* config helpers ([cc96179](https://github.com/adobe/aem-sidekick/commit/cc9617942e424444ea50a3e75f3d6682d42715c1))
* context menus ([aea84d8](https://github.com/adobe/aem-sidekick/commit/aea84d81276fbf474695f0eb9441f4f82e6cab0e))
* generate source maps ([3e7f447](https://github.com/adobe/aem-sidekick/commit/3e7f44762a97aec0a5b672d0672816a63360d90f))
* get project and state ([ae9799e](https://github.com/adobe/aem-sidekick/commit/ae9799ebb310560d69f27451860eed0ef57e935d))
* support for modals and toasts ([1590dbd](https://github.com/adobe/aem-sidekick/commit/1590dbd166d7756d8895cc34f2357eaae4724544))
* transient match from url cache ([664ae64](https://github.com/adobe/aem-sidekick/commit/664ae64c04dcd1fe24500ec07e091af30d51f3bd))
* transient mode ([c28b540](https://github.com/adobe/aem-sidekick/commit/c28b540ba9ebbb9f31ee208065bb4c9da64e671e))
* url cache ([8b0e166](https://github.com/adobe/aem-sidekick/commit/8b0e166e77d9aac7c0bd65b318f13ef2a9ffb022))
