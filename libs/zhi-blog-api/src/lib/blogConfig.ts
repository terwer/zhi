/*
 * Copyright (c) 2023, Terwer . All rights reserved.
 * DO NOT ALTER OR REMOVE COPYRIGHT NOTICES OR THIS FILE HEADER.
 *
 * This code is free software; you can redistribute it and/or modify it
 * under the terms of the GNU General Public License version 2 only, as
 * published by the Free Software Foundation.  Terwer designates this
 * particular file as subject to the "Classpath" exception as provided
 * by Terwer in the LICENSE file that accompanied this code.
 *
 * This code is distributed in the hope that it will be useful, but WITHOUT
 * ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or
 * FITNESS FOR A PARTICULAR PURPOSE.  See the GNU General Public License
 * version 2 for more details (a copy is included in the LICENSE file that
 * accompanied this code).
 *
 * You should have received a copy of the GNU General Public License version
 * 2 along with this work; if not, write to the Free Software Foundation,
 * Inc., 51 Franklin St, Fifth Floor, Boston, MA 02110-1301 USA.
 *
 * Please contact Terwer, Shenzhen, Guangdong, China, youweics@163.com
 * or visit www.terwer.space if you need additional information or have any
 * questions.
 */

import BlogPlaceholder from "./blogPlaceholder"
import PageTypeEnum from "./enums/pageTypeEnum"
import CategoryTypeEnum from "./enums/categoryTypeEnum"
import PreferenceConfig from "./PreferenceConfig"
import PicbedServiceTypeEnum from "./enums/picbedServiceTypeEnum"
import CoverMode from "./enums/coverModeEnum"
import MathRenderModeEnum from "./enums/mathRenderModeEnum"

/**
 * 页面类型
 */
export enum PageType {
  /**
   * Markdown正文
   */
  Markdown,

  /**
   * HTML
   */
  Html,

  /**
   * 属性
   */
  Formatter,

  /**
   * Markdown和属性
   */
  Markdown_And_Formatter,

  /**
   * MDX
   *
   * @see {@link https://mdxjs.com/ mdx}
   */
  MDX,
}

/**
 * 密码类型
 */
export enum PasswordType {
  /**
   * 密码
   */
  PasswordType_Password,

  /**
   * token
   */
  PasswordType_Token,

  /**
   * cookie
   */
  PasswordType_Cookie,

  /**
   * none
   */
  PasswordType_None,
}

/**
 * 博客通用配置类
 */
abstract class BlogConfig {
  /**
   * 首页
   */
  public home?: string

  /**
   * API地址
   */
  public apiUrl: string

  /**
   * 用户名
   */
  public username?: string

  /**
   * 用户名标题，不设置自动选择，默认 undefined
   */
  public usernameLabel?: string

  /**
   * 密码类型
   */
  public passwordType: PasswordType

  /**
   * 密码
   */
  public password: string

  /**
   * 密码标题，不设置自动选择，默认 undefined
   */
  public passwordLabel?: string

  /**
   * 密码/token设置地址
   */
  public tokenSettingUrl?: string

  /**
   * 标识
   */
  public blogid?: string

  /**
   * 博客名（API获取）
   */
  public blogName?: string

  /**
   * API 是否可用
   */
  public apiStatus: boolean

  /**
   * 文章别名key
   */
  public posidKey: string

  /**
   * 预览链接
   */
  public previewUrl?: string

  /**
   * 预览链接是否可用，true 和 undefined 都选择
   */
  public previewUrlEnabled = true

  /**
   * 文章预览链接
   */
  public previewPostUrl?: string

  /**
   * 文章类型
   */
  public pageType?: PageTypeEnum

  /**
   * 操作提示
   */
  public placeholder?: BlogPlaceholder | undefined

  /**
   * 偏好设置
   */
  public preferenceConfig?: PreferenceConfig | undefined

  /**
   * 跨域代理地址
   */
  public middlewareUrl?: string

  /**
   * 新跨域代理地址
   */
  public corsAnywhereUrl?: string

  /**
   * 是否启用新跨域代理模式（针对 CORS 受限平台，如 Telegra.ph）
   * true 时优先级高于 forceProxy，强制走 middleware-fetch
   */
  public isCorsProxy?: boolean

  /**
   * cookie数组
   */
  public corsCookieArray: string[]

  /**
   * 是否启用用户名
   */
  public usernameEnabled = false

  /**
   * 是否启用首页，true 和 undefined 都选择
   */
  public homeEnabled = true

  /**
   * 是否启用API地址，true 和 undefined 都选择
   */
  public apiUrlEnabled = true

  /**
   * 是否允许修改预览地址
   */
  public allowPreviewUrlChange = true

  /**
   * 是否展示Token设置地址
   */
  public showTokenTip = false

  /**
   * 是否开启知识空间，如果开启了，blogid就保存默认的知识空间ID
   */
  public knowledgeSpaceEnabled?: boolean

  /**
   * 知识空间名称，例如：语雀叫做知识库、Confluence叫做知识空间、Notion可以叫做根页面
   */
  public knowledgeSpaceTitle?: string

  /**
   * 知识空间类型
   */
  public knowledgeSpaceType: CategoryTypeEnum

  /**
   * 是否允许修改知识空间
   */
  public allowKnowledgeSpaceChange: boolean

  /**
   * 是否开启摘要
   */
  public descEnabled?: boolean

  /**
   * 是否开启摘要
   */
  public tagEnabled?: boolean

  /**
   * 是否开启分类
   */
  public cateEnabled?: boolean

  /**
   * 是否允许修改分类
   */
  public allowCateChange: boolean

  /**
   * 分类名称，默认：文章分类
   */
  public cateTitle?: string

  /**
   * 分类类型，默认无
   */
  public categoryType: CategoryTypeEnum

  /**
   * 是否生成YAML永久链接
   */
  public yamlLinkEnabled: boolean

  /**
   * 是否运行标签别名
   */
  public tagSlugEnabled: boolean

  /**
   * 是否使用标题作为MD 文件名
   */
  useMdFilename?: boolean

  /**
   * 是否使用路径作为分类
   */
  usePathCategory?: boolean

  /**
   * 是否允许分类搜索
   */
  public cateSearchEnabled?: boolean

  /**
   * 平台是否支持原生封面字段。
   *
   * 支持时发布层会按「文档题头图 → 正文首图 → 自定义」解析封面；
   * 不支持的平台保持原有正文行为，不做封面映射。
   */
  public coverEnabled?: boolean

  /**
   * 平台封面字段的接收方式：直接使用 URL 或先上传再设置附件。
   */
  public coverMode?: CoverMode

  /**
   * 平台是否支持在发布时设置特色图片（featured image / 特写图）。
   *
   * 默认 false：只有确认支持该能力的平台才在平台配置中开启。
   * 支持时发布层会展示特色图片表单，并把用户选择映射到平台原生字段。
   */
  public featuredImageEnabled?: boolean

  /**
   * 平台是否支持在发布时选择文章发布状态（发布 / 草稿 / 私密）。
   *
   * 默认 false：发布状态目前主要由 MetaWeblog、WordPress 等平台提供，
   * 不支持的平台保持关闭，避免发布表单出现无效选项。
   */
  public postStatusEnabled?: boolean

  /**
   * 平台是否支持在发布时自定义发布时间（`dateCreated` / publish time）。
   *
   * 默认 true：多数平台会通过 API 字段或 YAML front matter 使用发布时间；
   * 不支持自定义发布时间的平台可在平台配置中显式关闭。
   */
  public publishTimeEnabled?: boolean

  /**
   * 平台是否支持通过 YAML Front Matter 写入封面（如 Hexo 等静态站平台）。
   *
   * 默认 false：只有确认通过主题读取 YAML 封面字段的平台才在平台配置中开启；
   * 开启后发布层会把解析并上传后的封面地址写入 Front Matter。
   */
  public yamlCoverEnabled?: boolean

  /**
   * YAML Front Matter 封面字段名，仅在 `yamlCoverEnabled` 开启时生效。
   *
   * 默认 "cover"；Hexo 等主题可配置为 "top_img"、"index_img" 等字段名。
   */
  public yamlCoverKey?: string

  /**
   * 是否支持 PicGo 图片上传
   */
  public picgoPicbedSupported?: boolean

  /**
   * 是否支持平台图片上传
   */
  public bundledPicbedSupported?: boolean

  /**
   * 图片存储目录，部分平台会用到，从仓库根目录开始算，默认为 images
   */
  public imageStorePath?: string
  /**
   * 图片链接目录，部分平台会用到，不同平台规则不一致，默认为 images
   */
  public imageLinkPath?: string

  /**
   * 图床服务类型
   */
  public picbedService?: PicbedServiceTypeEnum

  /**
   * 平台公式渲染模式。
   *
   * 默认保留公式原文，由平台自身渲染；平台不支持公式时再显式切换渲染方式。
   */
  public mathRenderMode?: MathRenderModeEnum

  /**
   * `mathRenderMode = RemoteImage` 时使用的公式图片地址模板。
   *
   * 使用 `{tex}` 作为 URL 编码后的公式占位符，例如：
   * `https://www.zhihu.com/equation?tex={tex}`。
   */
  public mathImageUrlTemplate?: string

  /**
   * 强制使用代理
   */
  public forceProxy?: boolean

  /**
   * JSON 字符串存储动态的 YAML 预设
   */
  public dynYamlCfg?: string

  protected constructor() {
    this.home = ""
    this.apiUrl = ""
    this.username = ""
    this.passwordType = PasswordType.PasswordType_Password
    this.password = ""
    this.blogid = ""
    this.blogName = ""
    this.posidKey = ""
    this.previewUrl = ""
    this.previewPostUrl = this.previewUrl
    this.pageType = PageTypeEnum.Markdown
    this.placeholder = undefined
    this.preferenceConfig = new PreferenceConfig()
    this.middlewareUrl = ""
    this.corsAnywhereUrl = ""
    this.isCorsProxy = false
    this.corsCookieArray = []
    this.usernameEnabled = false
    this.homeEnabled = true
    this.apiUrlEnabled = true
    this.showTokenTip = false
    this.allowPreviewUrlChange = true
    this.knowledgeSpaceEnabled = false
    this.knowledgeSpaceTitle = "知识库"
    this.allowKnowledgeSpaceChange = false
    this.knowledgeSpaceType = CategoryTypeEnum.CategoryType_None
    this.descEnabled = false
    this.tagEnabled = false
    this.cateEnabled = false
    this.cateTitle = "文章分类"
    this.allowCateChange = false
    this.categoryType = CategoryTypeEnum.CategoryType_None
    this.previewUrlEnabled = true
    this.yamlLinkEnabled = true
    this.tagSlugEnabled = false
    this.useMdFilename = false
    this.usePathCategory = false
    this.cateSearchEnabled = false
    this.coverEnabled = false
    this.coverMode = CoverMode.Url
    this.featuredImageEnabled = false
    this.postStatusEnabled = false
    this.publishTimeEnabled = true
    this.yamlCoverEnabled = false
    this.yamlCoverKey = "cover"
    this.picgoPicbedSupported = false
    this.bundledPicbedSupported = false
    this.picbedService = PicbedServiceTypeEnum.None
    this.mathRenderMode = MathRenderModeEnum.Native
    this.mathImageUrlTemplate = ""
    this.imageStorePath = "images"
    this.imageLinkPath = "images"
    this.forceProxy = false
    this.dynYamlCfg = "{}"
  }
}

export default BlogConfig
