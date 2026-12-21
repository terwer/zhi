# zhi-blog-api

## 1.88.0

### Minor Changes

- 5d2c9c7: feat: add common capability flags on `BlogConfig` for API and web platforms, grouped as cover capabilities (`featuredImageEnabled`, `yamlCoverEnabled`, `yamlCoverKey` defaulting to `"cover"`) and publish behavior controls (`postStatusEnabled`, `publishTimeEnabled`).

## 1.87.0

### Minor Changes

- feat: add math contract
- 6224266: feat: add a generic cover-image contract (`Post.cover`, `CoverSource`, `BlogConfig.coverEnabled`/`coverMode`, `PostUtil.extractFirstImage`) and expose the SiYuan document title image through `ISiyuanKernelApi.getDocTitleImage`.
- 4906683: feat: add a generic math-render contract (`MathRenderModeEnum`, `BlogConfig.mathRenderMode`, `BlogConfig.mathImageUrlTemplate`) so platforms can declare how publish-time formulas are rendered.

### Patch Changes

- Updated dependencies
  - zhi-lib-base@0.14.0
  - zhi-common@1.40.0

## 1.86.0

### Minor Changes

- feat: add generic cover-image contract
  - 新增 `CoverMode` 枚举（`url` / `upload`），用于描述平台封面字段的接收方式
  - 新增 `CoverSource` 枚举（`titleImage` / `firstBodyImage` / `custom`），用于标识封面来源
  - `Post` 新增 `cover`、`coverSource` 字段
  - `BlogConfig` 新增 `coverEnabled`、`coverMode` 字段
  - `PostUtil` 新增 `extractFirstImage(post?)`，用于提取正文首图

### Patch Changes

- Updated dependencies
  - zhi-lib-base@0.13.0
  - zhi-common@1.39.0

## 1.85.0

### Minor Changes

- feat: add slug api

### Patch Changes

- Updated dependencies
  - zhi-lib-base@0.13.0
  - zhi-common@1.39.0

## 1.84.0

### Minor Changes

- feat: add runtime log config

### Patch Changes

- Updated dependencies
  - zhi-lib-base@0.12.0
  - zhi-common@1.38.0

## 1.83.0

### Minor Changes

- feat: add deps

### Patch Changes

- Updated dependencies
- Updated dependencies
  - zhi-lib-base@0.10.0
  - zhi-common@1.37.0

## 1.82.1

### Patch Changes

- Updated dependencies
  - zhi-common@1.35.1

## 1.82.0

### Minor Changes

- feat: add cors option

## 1.81.0

### Minor Changes

- feat: add isCorsProxy option to BlogConfig for CORS-restricted platforms (e.g. Telegra.ph)

## 1.80.0

### Minor Changes

- feat: new build

## 1.79.0

### Minor Changes

- 887c24d: feat: add preview link open mode

## 1.78.0

### Minor Changes

- feat: add logoutWebAuth SPI for unified web auth logout
- feat: add Web auth logout SPI with fail-fast base implementation and WebAdaptor forwarding.

## 1.77.0

### Minor Changes

- feat: Add publish validation SPI with default allow result and adaptor forwarding.

## 1.76.0

### Minor Changes

- feat: extend deletePost method with optional id and publishCfg parameters

## 1.75.0

### Minor Changes

- feat: add docTreeHierarchy

## 1.74.2

### Patch Changes

- Updated dependencies
  - zhi-common@1.35.0

## 1.74.1

### Patch Changes

- add macro

## 1.74.0

### Minor Changes

- add blog config options

## 1.73.1

### Patch Changes

- Updated dependencies
  - zhi-common@1.34.1

## 1.73.0

### Minor Changes

- feat: support array util

### Patch Changes

- Updated dependencies
  - zhi-common@1.34.0

## 1.72.0

### Minor Changes

- add post param for media object

## 1.71.0

### Minor Changes

- image path mapping

## 1.70.0

### Minor Changes

- support fold blocks for heading

## 1.69.0

### Minor Changes

- add embed block support

## 1.68.0

### Minor Changes

- add dataviews

## 1.67.2

### Patch Changes

- Updated dependencies
  - zhi-common@1.33.1

## 1.67.1

### Patch Changes

- feat: support dynamic yaml cfg as default

## 1.67.0

### Minor Changes

- feat: support outline and docTree
- feat: add outline and docTree

## 1.66.0

### Minor Changes

- feat: change uploadFile

## 1.65.0

### Minor Changes

- feat: passwordLabel default as undefined

## 1.64.0

### Minor Changes

- feat: add usernameLabel and passwordLabel option

## 1.63.0

### Minor Changes

- feat: fix post status

## 1.62.0

### Minor Changes

- feat: add post status enum

## 1.61.0

### Minor Changes

- feat: add forceProxy for telegra.ph like platforms

## 1.60.0

### Minor Changes

- feat: add image store path support for github and gitlab

## 1.59.0

### Minor Changes

- feat: add option for picgo

## 1.58.0

### Minor Changes

- feat: add picbed service type support

## 1.57.0

### Minor Changes

- feat: add picbed flags support

## 1.56.4

### Patch Changes

- Updated dependencies
  - zhi-common@1.33.0

## 1.56.3

### Patch Changes

- Updated dependencies
  - zhi-common@1.32.0

## 1.56.2

### Patch Changes

- fix: empty cate error

## 1.56.1

### Patch Changes

- feat: add cors cookie support

## 1.56.0

### Minor Changes

- feat: add cors cookie support

## 1.55.0

### Minor Changes

- feat: add corsAnywhereUrl

## 1.54.1

### Patch Changes

- Updated dependencies
  - zhi-common@1.31.0

## 1.54.0

### Minor Changes

- feat: add metadataMap

## 1.53.2

### Patch Changes

- Updated dependencies
  - zhi-common@1.30.0

## 1.53.1

### Patch Changes

- Updated dependencies
  - zhi-common@1.29.0

## 1.53.0

### Minor Changes

- convertToYaml add parameter

## 1.52.0

### Minor Changes

- feat: add yamlType

## 1.51.2

### Patch Changes

- fix: change editMode type

## 1.51.1

### Patch Changes

- fix: export PageEditMode

## 1.51.0

### Minor Changes

- feat: add editMode for post

## 1.50.4

### Patch Changes

- Updated dependencies
  - zhi-common@1.28.0

## 1.50.3

### Patch Changes

- Updated dependencies
  - zhi-common@1.27.0

## 1.50.2

### Patch Changes

- Updated dependencies
  - zhi-common@1.26.1

## 1.50.1

### Patch Changes

- Updated dependencies
  - zhi-common@1.26.0

## 1.50.0

### Minor Changes

- add originalId for post

## 1.49.0

### Minor Changes

- feat: add previewPostUrl

## 1.48.0

### Minor Changes

- feat: add getPostPreviewUrl

## 1.47.0

### Minor Changes

- feat: add checkAuth for blog api

## 1.46.5

### Patch Changes

- Updated dependencies
  - zhi-common@1.25.0

## 1.46.4

### Patch Changes

- Updated dependencies
  - zhi-common@1.24.4

## 1.46.3

### Patch Changes

- Updated dependencies
  - zhi-lib-base@0.8.0
  - zhi-common@1.24.3

## 1.46.2

### Patch Changes

- Updated dependencies
  - zhi-lib-base@0.7.0
  - zhi-common@1.24.2

## 1.46.1

### Patch Changes

- Updated dependencies
- Updated dependencies
  - zhi-lib-base@0.6.0
  - zhi-common@1.24.1

## 1.46.0

### Minor Changes

- feat: add originalTitle

## 1.45.0

### Minor Changes

- feat: not force lowercase

## 1.44.4

### Patch Changes

- fix: remove same item

## 1.44.3

### Patch Changes

- Updated dependencies
  - zhi-common@1.24.0

## 1.44.2

### Patch Changes

- fix: add search

## 1.44.1

### Patch Changes

- fix: add search option

## 1.44.0

### Minor Changes

- feat: add search for getCategories

## 1.43.0

### Minor Changes

- feat: add mdFilename

## 1.42.0

### Minor Changes

- feat: add usePathCategory

## 1.41.0

### Minor Changes

- feat: add useMdFilename

## 1.40.0

### Minor Changes

- feat: add mdFilename

## 1.39.0

### Minor Changes

- feat: export TagInfo

## 1.38.0

### Minor Changes

- feat: add getTags method

## 1.37.1

### Patch Changes

- feat: add tagSlugEnabled

## 1.37.0

### Minor Changes

- feat: add tags_slugs field

## 1.36.3

### Patch Changes

- feat: add filename for uploadFile

## 1.36.2

### Patch Changes

- fix: deduplicate duplicate null values

## 1.36.1

### Patch Changes

- fix； change empty categories

## 1.36.0

### Minor Changes

- feat: YAML serialization requires merge labels and classifications

## 1.35.0

### Minor Changes

- feat: Extract fromYaml and toYamlObj

## 1.34.14

### Patch Changes

- Updated dependencies
  - zhi-common@1.23.7

## 1.34.13

### Patch Changes

- Updated dependencies
  - zhi-common@1.23.6

## 1.34.12

### Patch Changes

- feat: add keep title

## 1.34.11

### Patch Changes

- feat: add keepTitle

## 1.34.10

### Patch Changes

- Updated dependencies
  - zhi-common@1.23.5

## 1.34.9

### Patch Changes

- fix: remove unused type define

## 1.34.8

### Patch Changes

- Updated dependencies
  - zhi-lib-base@0.5.0
  - zhi-common@1.23.4

## 1.34.7

### Patch Changes

- Updated dependencies
  - zhi-common@1.23.3

## 1.34.6

### Patch Changes

- Updated dependencies
  - zhi-common@1.23.2

## 1.34.5

### Patch Changes

- 8a55a296: fix yaml error

## 1.34.4

### Patch Changes

- fix field error

## 1.34.3

### Patch Changes

- fix deps

## 1.34.2

### Patch Changes

- add yamlLinkEnabled

## 1.34.1

### Patch Changes

- fix: fix tag split

## 1.34.0

### Minor Changes

- feat: optimize YAML null handling

## 1.33.1

### Patch Changes

- export PreferenceConfig

## 1.33.0

### Minor Changes

- add removeWidgetTag option

### Patch Changes

- add PreferenceConfig

## 1.32.2

### Patch Changes

- Updated dependencies
  - zhi-common@1.23.1

## 1.32.1

### Patch Changes

- fix date type

## 1.32.0

### Minor Changes

- add fromYaml

## 1.31.1

### Patch Changes

- add knowledgeSpaceReadonlyModeTip

## 1.31.0

### Minor Changes

- add allowKnowledgeSpaceChange

### Patch Changes

- Updated dependencies
  - zhi-common@1.23.0

## 1.30.1

### Patch Changes

- Updated dependencies
  - zhi-common@1.22.0

## 1.30.0

### Minor Changes

- add YamlConvertAdaptor

## 1.29.1

### Patch Changes

- Updated dependencies
  - zhi-common@1.21.0

## 1.29.0

### Minor Changes

- add knowledgeSpaceType

## 1.28.0

### Minor Changes

- add getCategoryTreeNodes

## 1.27.0

### Minor Changes

- add allowCateChange

## 1.26.0

### Minor Changes

- add cateReadonlyModeTip

## 1.25.1

### Patch Changes

- add CategoryTypeEnum

## 1.25.0

### Minor Changes

- add categoryType

## 1.24.1

### Patch Changes

- Updated dependencies
  - zhi-common@1.20.0

## 1.24.0

### Minor Changes

- add autoSummary

### Patch Changes

- Updated dependencies
  - zhi-common@1.19.0

## 1.23.1

### Patch Changes

- Updated dependencies
  - zhi-common@1.18.0

## 1.23.0

### Minor Changes

- fix timrzone error

### Patch Changes

- Updated dependencies
  - zhi-common@1.17.0

## 1.22.1

### Patch Changes

- add yaml
- add yaml
- add yaml
- add yaml

## 1.22.0

### Minor Changes

- add yaml
- add formatNumToZhDate

## 1.21.0

### Minor Changes

- add yaml prop

## 1.20.22

### Patch Changes

- remove duplicate parameters

## 1.20.21

### Patch Changes

- change preEditPost

## 1.20.20

### Patch Changes

- add dynCfg parameter

## 1.20.19

### Patch Changes

- add preEditPost

## 1.20.18

### Patch Changes

- add preEditPost method

## 1.20.17

### Patch Changes

- make placeholder public

## 1.20.16

### Patch Changes

- fix fields

## 1.20.15

### Patch Changes

- change base class

## 1.20.14

### Patch Changes

- change return type

## 1.20.13

### Patch Changes

- feat: add html format

## 1.20.12

### Patch Changes

- add well message

## 1.20.11

### Patch Changes

- add error message

## 1.20.10

### Patch Changes

- Updated dependencies
  - zhi-lib-base@0.4.4

## 1.20.9

### Patch Changes

- add rest methods support

## 1.20.8

### Patch Changes

- add knowledgeSpaceTitle

## 1.20.7

### Patch Changes

- fix method

## 1.20.6

### Patch Changes

- make apiUrl public

## 1.20.5

### Patch Changes

- make middlewareUrl public

## 1.20.4

### Patch Changes

- Updated dependencies
  - zhi-lib-base@0.4.3

## 1.20.3

### Patch Changes

- feat: add enableKnowledgeSpace property

## 1.20.2

### Patch Changes

- fix type error

## 1.20.1

### Patch Changes

- add middlewareUrl for webconfig

## 1.20.0

### Minor Changes

- add metadata for webapi

## 1.19.0

### Minor Changes

- add webconfig
- add updateCfg method for web auth

## 1.18.3

### Patch Changes

- allow web api build cookies

## 1.18.2

### Patch Changes

- add electron cookie

## 1.18.1

### Patch Changes

- fix getMetaData type

## 1.18.0

### Minor Changes

- change blog base api

## 1.17.3

### Patch Changes

- update WebAdaptor

## 1.17.2

### Patch Changes

- fix export error

## 1.17.1

### Patch Changes

- export WebAdaptor

## 1.17.0

### Minor Changes

- add WebAdaptor

## 1.16.0

### Minor Changes

- add tokenSettingUrl setting

## 1.15.0

### Minor Changes

- rollback apiStatus property

## 1.14.0

### Minor Changes

- remove apiStatus

## 1.13.5

### Patch Changes

- fix debug log
- Updated dependencies
  - zhi-lib-base@0.4.2

## 1.13.4

### Patch Changes

- add str func

## 1.13.3

### Patch Changes

- add cate slugs

## 1.13.2

### Patch Changes

- add blogid

## 1.13.1

### Patch Changes

- change logger

## 1.13.0

### Minor Changes

- add middleware url config

## 1.12.0

### Minor Changes

- add publish bridge

## 1.11.0

### Minor Changes

- suupport cookie

## 1.10.0

### Minor Changes

- add custom-expires attr

## 1.9.0

### Minor Changes

- add attrs

## 1.8.0

### Minor Changes

- add editor dom

## 1.7.2

### Patch Changes

- fix content

## 1.7.1

### Patch Changes

- update deps

## 1.7.0

### Minor Changes

- add markdown to post model

## 1.6.10

### Patch Changes

- fix deps
- Updated dependencies
  - zhi-lib-base@0.4.1

## 1.6.9

### Patch Changes

- Updated dependencies
  - zhi-lib-base@0.4.0

## 1.6.8

### Patch Changes

- Updated dependencies
  - zhi-lib-base@0.3.1

## 1.6.7

### Patch Changes

- Updated dependencies
  - zhi-lib-base@0.3.0

## 1.6.6

### Patch Changes

- add hash query string
- Updated dependencies
  - zhi-lib-base@0.2.6

## 1.6.5

### Patch Changes

- fix esbuild deps
- Updated dependencies
  - zhi-lib-base@0.2.5

## 1.6.4

### Patch Changes

- update deps
- Updated dependencies
  - zhi-lib-base@0.2.4

## 1.6.3

### Patch Changes

- update deps
- Updated dependencies
  - zhi-lib-base@0.2.3

## 1.6.2

### Patch Changes

- update deps
- Updated dependencies
  - zhi-lib-base@0.2.2

## 1.6.1

### Patch Changes

- update deps
- Updated dependencies
  - zhi-lib-base@0.2.1
