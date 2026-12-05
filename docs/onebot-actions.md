# OneBot Actions

> 由 `packages/onebot/src/action-docs.ts` 从各 `ActionSpec.describe()` 自动生成，请勿手改。
> 覆盖完整声明式 Action registry；保留的 raw `.handle_quick_operation` / `.handle_quick_operation_async` handler 不生成文档。

共 198 个声明式 action。

### `_del_group_notice` · 扩展

删除群公告（fid 或 notice_id 二选一）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `fid` | string | – |  |  |
| `notice_id` | string | – |  |  |

### `_get_friend_dress` · 扩展

获取指定 QQ 号正在使用的个性装扮（挂件/名片/来电/输入状态等）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `user_id` | uint | ✓ |  | 目标 QQ 号 |

**返回:** `装扮信息；目标未使用任何可查询装扮时 items 为空数组。网络失败、未登录态/风控、页面改版、返回账号与请求不一致时返回失败并附具体原因`

### `_get_group_notice` · 扩展

获取群公告

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |

**返回:** `普通公告与新成员公告的合并数组；send_to_new_members 标识后者；图片含 id、url、宽高`

### `_get_model_show` · 扩展

获取机型展示（兼容 mock）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `model` | string | – | `""` |  |

**返回:** `数组，每项含 variants（回显请求的机型名与 need_pay 标记）。`

### `_mark_all_as_read` · 扩展

标记全部已读

_无参数_

### `_send_group_notice` · 扩展

发送群公告（支持置顶、弹窗、新成员、群昵称引导与确认）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `content` | string | ✓ |  | 公告正文 |
| `image` | string | – | `""` | 可选公告图片（本地路径、URL 或 base64） |
| `pinned` | int | – | `0` | 是否置顶：1=置顶，0=不置顶 |
| `type` | int | – |  | 发布类型：1=普通公告，20=新成员公告；建议使用 send_to_new_members |
| `send_to_new_members` | bool | – |  | 是否在成员新加入群时发送（与 type=20 等价） |
| `is_show_edit_card` | int | – | `1` | 是否引导群成员修改群昵称：1=是，0=否 |
| `tip_window_type` | int | – | `1` | 弹窗展示：0=开启弹窗，1=关闭弹窗（QQ 原始字段为反向语义） |
| `confirm_required` | int | – | `1` | 是否需要群成员确认收到：1=是，0=否 |

**约束:** `type must be 1 (regular) or 20 (new members)`；`send_to_new_members conflicts with type`

### `_set_model_show` · 扩展

设置机型展示（占位）

_无参数_

### `.get_word_slices` · 扩展

分词（未实现）

_无参数_

### `add_custom_face` · 扩展

添加收藏表情

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `file` | string | ✓ |  |  |

### `add_group_tag` · 群管理

向某个群分类添加资料标签

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_class` | int | ✓ |  |  |
| `name` | string | ✓ |  |  |

### `bot_exit` · 扩展

退出机器人

_无参数_

### `can_send_image` · 信息

_无参数_

**返回:** `能力查询结果。`

### `can_send_record` · 信息

_无参数_

**返回:** `能力查询结果。`

### `cancel_group_album_media_like` · 群相册

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `album_id` | string | ✓ |  |  |
| `batch_id` | string | ✓ |  |  |
| `lloc` | string | – |  |  |

### `cancel_group_todo` · 扩展

取消群待办

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `message_id` | messageId | ✓ |  |  |

### `check_url_safely` · 扩展

检查链接安全性

_无参数_

**返回:** `{ level }：安全等级（占位实现，恒为 1）。`

### `clean_cache` · 扩展

清理缓存

_无参数_

### `clean_stream_temp_file` · 流式接口

清理流式传输临时文件(仅清理 stream 上传/下载目录)

_无参数_

**返回:** `{ message, removed }`

### `click_inline_keyboard_button` · 扩展

点击内联键盘按钮

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `bot_appid` | uint | ✓ |  |  |
| `msg_seq` | uint | ✓ |  |  |
| `button_id` | string | ✓ |  |  |
| `callback_data` | string | – | `""` |  |

### `comment_qzone` · 空间

评论一条说说（QQ 空间，支持纯文字或带图；传 images 自动上传）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `tid` | string | ✓ |  | 说说 tid |
| `content` | string | ✓ |  | 评论内容 |
| `target_uin` | uint | – |  | 说说所属 QQ 号，省略则为机器人自己 |
| `images` | string[] | – |  | 图片数组（可选），支持 file:// http:// base64://；自动上传 |

### `complete_group_todo` · 扩展

完成群待办

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `message_id` | messageId | ✓ |  |  |

### `create_collection` · 扩展

创建收藏（未实现）

_无参数_

### `create_flash_task` · 扩展

创建闪传任务

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `files` | raw | – |  | 路径、{ file, name }，或它们的数组 |
| `name` | string | – |  |  |
| `thumb_path` | string | – |  |  |

### `create_group_file_folder` · 群文件

创建群文件夹

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `name` | string | ✓ |  |  |
| `parent_id` | string | – | `"/"` |  |

**返回:** `{ result: { retCode, retMsg }, groupItem: { folderInfo: { folderId, folderName, folderPath, createTime, modifyTime, createUin, modifyUin } } }`

### `del_group_album_media` · 群相册

删除群相册图片或视频

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `album_id` | string | ✓ |  |  |
| `lloc` | string | ✓ |  | 图片长定位标识，或视频 id |

### `delete_custom_face` · 扩展

删除收藏表情

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `emoji_id` | string | ✓ |  |  |

### `delete_essence_msg` · 扩展

移除精华消息

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `message_id` | messageId | ✓ |  |  |

### `delete_flash_file` · 扩展

删除闪传文件

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `fileset_id` | string | ✓ |  |  |

### `delete_friend` · 好友

删除好友

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `user_id` | uint | ✓ |  | QQ 号 |
| `block` | bool | – | `false` |  |

### `delete_group_file` · 群文件

删除群文件

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `file_id` | string | ✓ |  |  |

### `delete_group_file_folder` · 群文件

删除群文件夹

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `folder_id` | string | ✓ |  |  |

### `delete_group_folder` · 扩展

删除群文件夹

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `folder_id` | string | ✓ |  |  |

### `delete_group_tag` · 群管理

从某个群分类移除资料标签

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_class` | int | ✓ |  |  |
| `name` | string | ✓ |  |  |

### `delete_msg` · 消息

撤回消息

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `message_id` | messageId | ✓ |  |  |

### `delete_qzone_msg` · 空间

删除一条说说（QQ 空间，按 tid）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `tid` | string | ✓ |  | 说说 tid（来自 get_qzone_msg_list / send_qzone_msg） |

### `do_group_album_comment` · 群相册

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `album_id` | string | ✓ |  |  |
| `lloc` | string | ✓ |  |  |
| `content` | string | ✓ |  |  |

### `download_file` · 扩展

下载文件（url 或 base64）到 data/downloads

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `url` | string | – | `""` |  |
| `base64` | string | – | `""` |  |
| `name` | string | – | `""` |  |
| `headers` | raw | – |  |  |

**返回:** `{ file }`

### `download_file_image_stream` · 流式接口

以流式方式下载图片(缓存图片 id / URL / stream 目录本地文件)

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `file` | string | – |  | 文件路径(限 stream 临时目录)/ http(s) URL |
| `file_id` | string | – |  | 文件 ID(缓存的图片/语音 id) |
| `chunk_size` | int | – |  | 分块大小(字节,默认 64KB) |

**返回:** `流式帧:file_info → file_chunk* → file_complete`

### `download_file_record_stream` · 流式接口

以流式方式下载语音(缓存语音 id / URL / stream 目录本地文件)

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `file` | string | – |  | 文件路径(限 stream 临时目录)/ http(s) URL |
| `file_id` | string | – |  | 文件 ID(缓存的图片/语音 id) |
| `chunk_size` | int | – |  | 分块大小(字节,默认 64KB) |

**返回:** `流式帧:file_info → file_chunk* → file_complete`

### `download_file_stream` · 流式接口

以流式方式下载文件(stream 目录本地文件 / URL / 缓存媒体)

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `file` | string | – |  | 文件路径(限 stream 临时目录)/ http(s) URL |
| `file_id` | string | – |  | 文件 ID(缓存的图片/语音 id) |
| `chunk_size` | int | – |  | 分块大小(字节,默认 64KB) |

**返回:** `流式帧:file_info → file_chunk* → file_complete`

### `download_fileset` · 扩展

解析闪传文件下载直链（不下载，由调用方实现下载）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `fileset_id` | string | ✓ |  |  |
| `file_name` | string | – |  |  |
| `file_index` | number | – |  |  |

**返回:** `{ url, file_name, file_size }`

### `fetch_custom_face` · 扩展

获取自定义表情

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `count` | int | – | `10` |  |
| `return_type` | string | – | `"url"` |  |

**返回:** `字符串数组：return_type=url 时为图片 URL，return_type=id 时为 emoji_id。`

### `fetch_custom_face_detail` · 扩展

获取自定义表情详情

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `count` | int | – | `48` |  |

**返回:** `自定义表情详情数组，包含资源标识、图片地址、摘要与描述。`

### `fetch_emoji_like` · 扩展

获取表情回应用户（NapCat 分页）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `message_id` | messageId | ✓ |  |  |
| `emojiId` | string | ✓ |  |  |
| `count` | int | – | `10` |  |
| `cookie` | string | – | `""` |  |

**返回:** `分页的表情回应用户列表（NapCat 形状），含分页游标 cookie 与首/末页标记。`

### `fetch_face_entity` · 系统表情

按编号查询 QQ 系统表情

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `face_id` | int | ✓ |  | QQ 系统表情编号 |
| `refresh` | bool | – | `false` | 是否强制从 QQ 刷新目录 |

**返回:** `表情详情；编号不存在时返回 null。`

### `fetch_ptt_text` · 扩展  _(别名: `get_ptt_text`, `get_record_text`)_

获取语音转文字结果

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `message_id` | messageId | ✓ |  |  |

**返回:** `{ text }：语音识别出的文本。`

### `fetch_super_face_id` · 系统表情

判断 QQ 系统表情是否使用超级表情格式

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `face_id` | int | ✓ |  | QQ 系统表情编号 |
| `refresh` | bool | – | `false` | 是否强制从 QQ 刷新目录 |

**返回:** `是否使用超级表情格式。`

### `fetch_sys_faces` · 系统表情

获取 QQ 系统表情目录

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `refresh` | bool | – | `false` | 是否强制从 QQ 刷新目录 |

**返回:** `按分组返回完整的 QQ 系统表情映射。`

### `forward_friend_single_msg` · 扩展

转发单条消息给好友

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `message_id` | messageId | ✓ |  |  |
| `user_id` | uint | ✓ |  |  |

### `forward_group_single_msg` · 扩展

转发单条消息到群

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `message_id` | messageId | ✓ |  |  |
| `group_id` | uint | ✓ |  |  |

### `friend_poke` · 扩展

好友拍一拍

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `user_id` | uint | ✓ |  |  |
| `target_id` | uint | – |  |  |

### `get_ai_characters` · 扩展

获取 AI 语音角色

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `chat_type` | int | – | `1` |  |

**返回:** `按分类分组的 AI 语音角色列表，每组含分类名与角色（id、名称、试听 URL）。`

### `get_ai_record` · 扩展

生成 AI 语音

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `character` | string | ✓ |  |  |
| `text` | string | ✓ |  |  |
| `chat_type` | int | – | `1` |  |

### `get_clientkey` · 扩展

获取 clientkey

_无参数_

**返回:** `{ clientKey, expireTime, keyIndex }：clientkey 及其过期时间与索引。`

### `get_collection_list` · 扩展

获取收藏列表

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `category` | int | – | `0` | 收藏分类 ID；0 表示全部分类 |
| `count` | int | – | `50` | 最多返回的收藏数量 |

**返回:** `返回收藏条目、是否还有更多数据及底部时间游标。`

### `get_cookies` · 扩展

获取 Cookies

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `domain` | string | – | `"qun.qq.com"` |  |

**返回:** `{ cookies }：指定域名的 Cookie 字符串。`

### `get_credentials` · 扩展

获取凭证

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `domain` | string | – | `"qun.qq.com"` |  |

**返回:** `{ cookies, token, csrf_token }：Cookie 字符串与 CSRF 令牌（token 与 csrf_token 同值）。`

### `get_csrf_token` · 扩展

获取 CSRF 令牌

_无参数_

**返回:** `{ token }：CSRF 令牌（bkn，数值）。`

### `get_doubt_friends_add_request` · 扩展

获取可疑好友申请

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `count` | int | – | `50` |  |

**返回:** `可疑好友申请数组，每项含 uid（作为处理用 flag）、昵称、来源、留言与申请时间。`

### `get_emoji_likes` · 扩展

获取表情回应用户

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `message_id` | messageId | ✓ |  |  |
| `emoji_id` | string | ✓ |  |  |

**返回:** `{ emoji_like_list }：回应该表情的用户列表（nick_name 恒为空串）。`

### `get_essence_msg_list` · 扩展

获取精华消息列表

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |

### `get_file` · 扩展

获取文件信息（仅图片/语音缓存；群文件请用 get_group_file_url）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `file_id` | string | – | `""` |  |
| `file` | string | – | `""` |  |

### `get_fileset_id` · 扩展

从 QQ 闪传分享码或官方分享链接获取 fileset_id

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `share_code` | string | ✓ |  | QQ 闪传分享码，或 https://qfile.qq.com/q/... 官方分享链接 |

**返回:** `{ fileset_id }：解析出的文件集 ID。`

### `get_fileset_info` · 扩展

获取文件集信息

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `fileset_id` | string | ✓ |  |  |

### `get_flash_file_list` · 扩展

获取闪传文件列表

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `fileset_id` | string | ✓ |  |  |

### `get_flash_file_url` · 扩展

获取闪传文件链接

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `fileset_id` | string | ✓ |  |  |
| `file_name` | string | – |  |  |
| `file_index` | number | – |  |  |

### `get_forward_msg` · 扩展

获取合并转发消息（id 或 message_id）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `id` | string | – |  |  |
| `message_id` | string | – |  |  |

**返回:** `{ messages }：转发内的消息节点数组（每项为 OneBot 消息事件，内部字段不固定）。`

### `get_friend_list` · 好友

获取好友列表

_无参数_

**返回:** `好友列表数组，每项含 QQ 号、昵称与备注。`

### `get_friend_msg_history` · 扩展

获取好友消息历史（无锚点时从服务器获取最新双向记录）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `user_id` | uint | ✓ |  |  |
| `message_id` | int | – | `0` |  |
| `count` | int | – | `20` | 无锚点时从 QQ 服务器获取最新双向历史；服务器或身份解析失败时动作失败，不返回不完整的本地缓存 |
| `reverse_order` | bool | – | `true` | 仅在 message_id 非 0 时生效；true 返回锚点及更旧消息，false 返回锚点及更新消息 |

**返回:** `{ messages }：好友消息事件对象数组（每项为 OneBot 消息事件，内部字段不固定）。`

### `get_friends_with_category` · 扩展

获取分组好友列表

_无参数_

**返回:** `好友分组数组；每组包含 categoryId、categoryName、categoryMbCount 和 buddyList。`

### `get_group_admin_settings` · 群管理

获取群管理设置的当前值

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |

**返回:** `与对应设置接口字段对齐的当前群管理设置。`

### `get_group_album_list` · 群相册

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |

**返回:** `群相册列表数组，每项为一个相册的基本信息。`

### `get_group_album_media_list` · 群相册

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `album_id` | string | ✓ |  |  |
| `attach_info` | string | – | `""` |  |

**返回:** `相册图片/视频列表及下一页分页游标；视频项包含 id、url、cover、尺寸、时长和多规格地址。`

### `get_group_at_all_remain` · 扩展

获取群 @全体成员 剩余次数

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |

**返回:** `{ can_at_all, remain_at_all_count_for_group, remain_at_all_count_for_uin }：@全体可用性与剩余次数。`

### `get_group_detail_info` · 扩展

获取群详细信息

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  |  |
| `no_cache` | bool | – | `false` |  |

### `get_group_file_system_info` · 扩展

获取群文件系统信息

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |

**返回:** `{ file_count, limit_count, used_space, total_space }：群文件数量与容量信息（均为服务端实际值）。`

### `get_group_file_url` · 群文件

获取群文件下载链接

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `file_id` | string | ✓ |  |  |
| `busid` | raw | – |  |  |

**返回:** `群文件下载链接。`

### `get_group_files_by_folder` · 群文件

获取群子目录文件列表

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `folder_id` | string | – | `""` |  |
| `folder` | string | – | `""` |  |

**返回:** `群文件系统信息（文件与文件夹列表）。`

### `get_group_honor_info` · 群信息

获取群荣誉信息

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `type` | string | – |  |  |

### `get_group_ignore_add_request` · 扩展

获取被忽略的入群请求（NapCat）

_无参数_

**返回:** `被忽略的入群请求数组（NapCat 字段命名），每项含请求序列、邀请人、群信息与处理标记。`

### `get_group_ignored_notifies` · 扩展

获取被过滤的入群请求

_无参数_

**返回:** `被过滤的入群请求数组，每项含群号、申请人、邀请人、留言与处理标记。`

### `get_group_info` · 群信息

获取群信息

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `no_cache` | bool | – | `false` |  |

**返回:** `群信息对象。`

### `get_group_info_ex` · 扩展

获取群信息（扩展）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  |  |
| `no_cache` | bool | – | `false` |  |

### `get_group_list` · 群信息

获取群列表

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `no_cache` | bool | – | `false` |  |

**返回:** `群信息对象数组。`

### `get_group_member_info` · 群信息

获取群成员信息

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `user_id` | uint | ✓ |  | QQ 号 |
| `no_cache` | bool | – | `false` |  |

**返回:** `群成员信息对象。`

### `get_group_member_list` · 群信息

获取群成员列表

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `no_cache` | bool | – | `false` |  |

**返回:** `群成员信息对象数组。`

### `get_group_msg_history` · 扩展

获取群消息历史

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `message_id` | int | – | `0` |  |
| `count` | int | – | `20` |  |
| `reverse_order` | bool | – | `true` | 仅在 message_id 非 0 时生效；true 返回锚点及更旧消息，false 返回锚点及更新消息 |

**返回:** `{ messages }：群消息事件对象数组（每项为 OneBot 消息事件，内部字段不固定）。`

### `get_group_root_files` · 群文件

获取群根目录文件列表

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |

**返回:** `群文件系统信息（文件与文件夹列表）。`

### `get_group_shut_list` · 扩展

获取群禁言列表

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |

**返回:** `仍在禁言中的成员数组，每项含 QQ 号、昵称与禁言到期时间戳（秒）。`

### `get_group_signed_list` · 扩展

获取群今日打卡列表

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |

### `get_group_system_msg` · 群信息

获取群系统消息

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | – |  |  |
| `only_pending` | bool | – | `false` |  |
| `count` | int | – | `50` | 每个收件箱最多读取的记录数 |

**返回:** `群系统消息数组，可按群号或未处理状态过滤。`

### `get_group_tags` · 群管理

读取某个群分类下的资料标签

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_class` | int | ✓ |  |  |

**返回:** `该分类下的资料标签列表。`

### `get_group_todo_list` · 扩展

获取群待办列表

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |

**返回:** `群待办数组，包含可用于待办操作的消息标识、服务端摘要与时间`

### `get_image` · 扩展

获取图片信息

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `file` | string | – | `""` |  |
| `file_id` | string | – | `""` |  |

### `get_login_info` · 信息

_无参数_

**返回:** `当前登录账号的 QQ 号与昵称。`

### `get_mini_app_ark` · 扩展

获取小程序卡片 ark

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `type` | string | – |  |  |
| `title` | string | – |  |  |
| `desc` | string | – |  |  |
| `picUrl` | string | – |  |  |
| `pic_url` | string | – |  |  |
| `jumpUrl` | string | – |  |  |
| `jump_url` | string | – |  |  |

### `get_msg` · 消息

获取消息

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `message_id` | messageId | ✓ |  |  |

**返回:** `消息事件对象（首次收到时存储的副本，已去除 post_type/self_id、附带 real_id 字段并刷新图片 URL）。`

### `get_msg_emoji_likes` · 扩展

获取一条消息的全部表情回应

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `message_id` | messageId | ✓ |  |  |

**返回:** `该消息上每个表情回应的编号、数量与用户列表。`

### `get_online_clients` · 扩展

获取在线客户端

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `no_cache` | bool | – | `false` | 是否强制刷新；QQ 当前仅暴露本地快照，true 会明确失败 |

**返回:** `{ clients }：QQ 本次会话最近推送的在线设备快照。`

### `get_private_file_url` · 群文件

获取私聊文件下载链接

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `user_id` | uint | – |  |  |
| `file_id` | string | ✓ |  |  |
| `file_hash` | string | – | `""` |  |

**返回:** `私聊文件下载链接。`

### `get_profile_like` · 扩展

获取资料点赞

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `user_id` | int | – | `0` |  |
| `start` | int | – | `0` |  |
| `count` | int | – | `10` |  |

**返回:** `点赞资料：uid、最近点赞时间、收藏与点赞统计及用户明细。`

### `get_qun_album_list` · 群相册

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `attach_info` | string | – | `""` |  |

**返回:** `NapCat 风格的相册列表封套：{album_list, attach_info, has_more}。`

### `get_qzone_feeds` · 空间

获取 QQ 空间好友动态（feed）；page_num 仅首页可靠，深翻页需时间游标（暂未实现）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `page_num` | int | – | `1` | 页码（1 起；仅首页可靠） |
| `count` | int | – | `10` | 本页数量 |

**返回:** `好友动态对象，含本页 feed 数组与是否有更多页。`

### `get_qzone_msg_list` · 空间

获取 QQ 空间说说列表（默认机器人自己的空间）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `target_uin` | uint | – |  | 目标 QQ 号，省略则取机器人自己 |
| `pos` | int | – | `0` | 起始偏移 |
| `num` | int | – | `20` | 本页数量 |

**返回:** `说说列表对象，含说说总数与本页说说数组。`

### `get_recent_contact` · 扩展

获取最近会话（占位）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `count` | int | – | `10` |  |

**返回:** `占位实现，恒返回空数组。`

### `get_record` · 扩展

获取语音信息；传 out_format 则服务端转码并附带 base64

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `file` | string | – | `""` |  |
| `file_id` | string | – | `""` |  |
| `out_format` | "mp3" \| "amr" \| "wma" \| "m4a" \| "spx" \| "ogg" \| "wav" \| "flac" | – |  |  |

### `get_rkey` · 扩展  _(别名: `nc_get_rkey`)_

获取下载 rkey

_无参数_

### `get_rkey_server` · 扩展

获取 rkey 服务器信息

_无参数_

**返回:** `{ expired_time, name, private_rkey?, group_rkey? }：rkey 过期时间与（存在时的）私聊/群聊 rkey。`

### `get_share_link` · 扩展

获取文件分享链接

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `fileset_id` | string | ✓ |  |  |

### `get_status` · 信息

_无参数_

**返回:** `运行状态。`online` 表示账号在线；`good` 表示已确认的收发链路健康状态；`time` 为当前账号服务实例运行秒数，与 #sl 同源。`

### `get_stranger_info` · 好友

获取陌生人信息

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `user_id` | uint | ✓ |  | QQ 号 |

**返回:** `用户资料，含账号标识、等级别名和可用的注册时间、会员信息。注册时间或会员信息未返回时省略对应字段；登录天数暂无可靠来源，不返回占位值。`

### `get_unidirectional_friend_list` · 扩展

获取单向好友列表

_无参数_

### `get_version_info` · 信息

_无参数_

**返回:** `实现与协议版本信息。`

### `group_poke` · 扩展

群拍一拍

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `user_id` | uint | ✓ |  | QQ 号 |

### `like_qzone` · 空间

给一条说说点赞（QQ 空间）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `tid` | string | ✓ |  | 说说 tid |
| `target_uin` | uint | – |  | 说说所属 QQ 号，省略则为机器人自己 |
| `abstime` | int | – | `0` | 说说发表时间（unix 秒），传真实值更可靠 |

### `list_filesets` · 扩展

列出当前账号的所有闪传文件集

_无参数_

### `mark_group_msg_as_read` · 扩展

标记群消息已读

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `message_id` | messageId | ✓ |  |  |
| `group_id` | uint | – |  |  |

### `mark_msg_as_read` · 扩展

标记消息已读（群聊/私聊自动路由）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `message_id` | messageId | ✓ |  |  |
| `target_id` | uint | – |  |  |

### `mark_private_msg_as_read` · 扩展

标记私聊消息已读

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `message_id` | messageId | ✓ |  |  |
| `user_id` | uint | – |  |  |

### `modify_custom_face` · 扩展

修改收藏表情备注

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `emoji_id` | string | ✓ |  |  |
| `desc` | string | – | `""` |  |

### `move_custom_face_to_front` · 扩展

收藏表情移到最前

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `emoji_id` | string | ✓ |  |  |

### `move_group_file` · 群文件

移动群文件

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `file_id` | string | ✓ |  |  |
| `parent_directory` | string | ✓ |  |  |
| `target_directory` | string | ✓ |  |  |

### `nc_get_packet_status` · 扩展

获取 packet 状态（占位）

_无参数_

**返回:** `占位实现，恒返回 null。`

### `nc_get_user_status` · 扩展

获取用户在线/扩展状态

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `user_id` | uint | ✓ |  |  |

**返回:** `{ status, ext_status }：用户在线状态码与扩展状态码。`

### `ocr_image` · 扩展  _(别名: `.ocr_image`)_

OCR 图片（服务端，需图片 URL 或已缓存的图片 file_id）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `image` | string | ✓ |  |  |

**返回:** `{ texts, language }：识别文本数组（含置信度与坐标）与识别语言。`

### `rename_flash_file` · 扩展

重命名闪传文件

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `fileset_id` | string | ✓ |  |  |
| `new_name` | string | ✓ |  |  |

### `rename_group_file` · 群文件

重命名群文件

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `file_id` | string | ✓ |  |  |
| `current_parent_directory` | string | – | `"/"` |  |
| `new_name` | string | ✓ |  |  |

### `rename_group_file_folder` · 群文件

重命名群文件夹

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `folder_id` | string | ✓ |  |  |
| `new_folder_name` | string | – | `""` |  |
| `name` | string | – | `""` |  |

### `request_decrypt_key` · 扩展

请求数据库解密密钥

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `db_path` | string | ✓ |  |  |

### `search_sys_faces` · 系统表情

搜索 QQ 系统表情

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `query` | string | ✓ |  | 编号、名称、别名或分组名 |

**返回:** `匹配编号、名称、别名或分组名的表情列表。`

### `send_ark_share` · 扩展

分享用户/群 Ark 卡片（NapCat 标准名）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `user_id` | uint | – |  |  |
| `group_id` | uint | – |  |  |
| `phone_number` | string | – | `""` |  |

**返回:** `{ arkMsg }：服务端生成的推荐联系人 Ark 卡片 JSON 字符串。`

### `send_custom_face` · 消息

发送账号收藏表情（emoji_id 或 MD5），保留表情显示样式

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `emoji_id` | string | ✓ |  | 当前账号收藏表情的完整 ID 或 32 位 MD5 |
| `group_id` | uint | – |  | 目标群号；与 user_id 二选一 |
| `user_id` | uint | – |  | 目标 QQ 号；与 group_id 二选一 |
| `reply_to` | messageId | – |  | 可选回复消息 ID |

**返回:** `{ message_id: number }`

### `send_flash_msg` · 扩展

发送闪传消息（私聊或群聊，引用 fileset_id 让对端下载）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `fileset_id` | string | ✓ |  |  |
| `user_id` | uint | – |  |  |
| `group_id` | uint | – |  |  |

**返回:** `{ message_id }`

### `send_forward_msg` · 扩展

发送合并转发（按 message_type/群号自动路由）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `messages` | message | – |  |  |
| `message` | message | – |  |  |
| `message_type` | string | – |  |  |
| `group_id` | int | – |  |  |
| `user_id` | int | – |  |  |
| `source` | string | – |  |  |
| `summary` | string | – |  |  |
| `prompt` | string | – |  |  |
| `news` | raw | – |  |  |

**返回:** `{ message_id, res_id, forward_id }`

### `send_group_ai_record` · 扩展

发送 AI 语音到群

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `character` | string | ✓ |  |  |
| `text` | string | ✓ |  |  |
| `chat_type` | int | – | `1` |  |

**返回:** `{ message_id }：已发送 AI 语音的 OneBot 消息 ID。`

### `send_group_ark_share` · 扩展

分享群 Ark 卡片（NapCat 标准名）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  |  |

**返回:** `服务端生成的群推荐 Ark 卡片 JSON 字符串。`

### `send_group_forward_msg` · 扩展

发送群合并转发

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `messages` | message | – |  |  |
| `message` | message | – |  |  |
| `source` | string | – |  |  |
| `summary` | string | – |  |  |
| `prompt` | string | – |  |  |
| `news` | raw | – |  |  |

**返回:** `{ message_id, res_id, forward_id }`

### `send_group_msg` · 消息

发送群消息

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `message` | message | ✓ |  |  |
| `auto_escape` | bool | – | `false` |  |

**返回:** `{ message_id: number }`

### `send_like` · 扩展

点赞

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `user_id` | uint | ✓ |  |  |
| `times` | int | – | `1` |  |

### `send_msg` · 消息

发送消息（按 message_type/群号 自动路由群聊或私聊）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `message` | message | ✓ |  |  |
| `message_type` | string | – |  |  |
| `group_id` | uint | – |  |  |
| `user_id` | uint | – |  |  |
| `auto_escape` | bool | – | `false` |  |

**返回:** `{ message_id: number }`

### `send_packet` · 扩展  _(别名: `.send_packet`)_

发送原始 SSO 包（cmd + hex data）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `cmd` | string | ✓ |  |  |
| `data` | string | – | `""` |  |
| `rsp` | bool | – | `true` |  |

### `send_poke` · 扩展

拍一拍（群聊/私聊自动路由）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `user_id` | uint | ✓ |  |  |
| `group_id` | uint | – |  |  |

### `send_private_forward_msg` · 扩展

发送私聊合并转发

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `user_id` | uint | ✓ |  |  |
| `messages` | message | – |  |  |
| `message` | message | – |  |  |
| `source` | string | – |  |  |
| `summary` | string | – |  |  |
| `prompt` | string | – |  |  |
| `news` | raw | – |  |  |

**返回:** `{ message_id, res_id, forward_id }`

### `send_private_msg` · 消息

发送私聊消息

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `user_id` | uint | ✓ |  |  |
| `message` | message | ✓ |  |  |
| `group_id` | int | – |  |  |
| `auto_escape` | bool | – | `false` |  |

**返回:** `{ message_id: number }`

### `send_qzone_msg` · 空间

发表说说（QQ 空间，支持纯文字或带图；传 images 自动上传；可设置查看权限）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `content` | string | ✓ |  | 说说正文 |
| `images` | string[] | – |  | 图片数组（可选），支持 file:// http:// base64://；自动上传 |
| `ugc_right` | int | – | `1` | 查看权限：1=所有人可见，4=好友可见，16=部分好友可见，64=仅自己可见，128=部分好友不可见 |
| `target_uins` | uint[] | – |  | 权限作用 QQ 号数组；ugc_right=16 时表示可见名单，128 时表示不可见名单 |

**约束:** `ugc_right must be one of 1, 4, 16, 64, 128`；`target_uins is required when ugc_right is 16 or 128`

### `send_tuwen_ark` · 扩展

发送图文 Ark 卡片（私聊/群聊）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `user_id` | uint | – |  |  |
| `group_id` | uint | – |  |  |
| `title` | string | ✓ |  |  |
| `desc` | string | ✓ |  |  |
| `summary` | string | – | `"[分享]"` |  |
| `preview_url` | string | – | `"https://tangram-1251316161.file.myqcloud.com/files/20210721/e50a8e37e08f29bf1ffc7466e1950690.png"` |  |
| `jump_url` | string | ✓ |  |  |

**返回:** `null`

### `set_diy_online_status` · 扩展

设置自定义在线状态

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `face_id` | int | ✓ |  |  |
| `face_type` | int | – | `1` |  |
| `wording` | string | – | `""` |  |

### `set_doubt_friends_add_request` · 扩展

处理可疑好友申请

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `flag` | string | ✓ |  |  |
| `approve` | bool | – | `true` |  |

### `set_essence_msg` · 扩展

设置精华消息

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `message_id` | messageId | ✓ |  |  |

### `set_friend_add_request` · 请求

处理好友添加请求

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `flag` | string | ✓ |  |  |
| `approve` | bool | – | `true` |  |

### `set_friend_remark` · 扩展

设置好友备注

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `user_id` | uint | ✓ |  |  |
| `remark` | string | ✓ |  |  |

### `set_friends_category` · 扩展

移动好友到指定分组

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `uin` | uint | ✓ |  | 要移动的好友 QQ 号 |
| `categoryId` | int | – |  | 目标分组 ID |
| `categoryName` | string | – |  | 目标分组名称（必须唯一且完全匹配） |

**约束:** `exactly one of: categoryId | categoryName`

**返回:** `成功时返回空数据。`

### `set_group_add_option` · 群管理

设置加群选项

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `add_type` | int | – | `0` |  |
| `group_question` | string | – |  |  |
| `group_answer` | string | – |  |  |

### `set_group_add_request` · 请求

处理加群请求

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `flag` | string | ✓ |  |  |
| `sub_type` | string | – |  |  |
| `type` | string | – |  |  |
| `approve` | bool | – | `true` |  |
| `reason` | string | – | `""` |  |

### `set_group_admin` · 群管理

设置/取消管理员

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `user_id` | uint | ✓ |  | QQ 号 |
| `enable` | bool | – | `true` |  |

### `set_group_album_media_like` · 群相册

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `album_id` | string | ✓ |  |  |
| `batch_id` | string | ✓ |  |  |
| `lloc` | string | – |  |  |

### `set_group_anonymous` · 群管理

匿名开关（未实现，返回 ok）

_无参数_

### `set_group_anonymous_ban` · 群管理

匿名禁言（未实现，返回 ok）

_无参数_

### `set_group_ban` · 群管理

禁言群成员（duration=0 解除）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `user_id` | uint | ✓ |  | QQ 号 |
| `duration` | int | – | `1800` |  |

### `set_group_card` · 群管理

设置群名片（空字符串清除）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `user_id` | uint | ✓ |  | QQ 号 |
| `card` | string | – | `""` |  |

### `set_group_kick` · 群管理

踢出群成员

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `user_id` | uint | ✓ |  | QQ 号 |
| `reject_add_request` | bool | – | `false` |  |

### `set_group_kick_members` · 群管理

批量踢出群成员

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `user_id` | uint[] | ✓ |  |  |
| `reject_add_request` | bool | – | `false` |  |

### `set_group_leave` · 群管理

退群

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |

### `set_group_member_invite_policy` · 群管理

设置群成员邀请策略

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `policy` | "disabled" \| "require_approval" \| "no_approval" \| "no_approval_under_100" | ✓ |  |  |

### `set_group_member_permissions` · 群管理

设置群成员权限（仅群主可改）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `allow_member_upload_album` | bool | – |  |  |
| `allow_member_temporary_session` | bool | – |  |  |
| `allow_member_create_group` | bool | – |  |  |

**约束:** `at least one of: allow_member_upload_album, allow_member_temporary_session, allow_member_create_group`

### `set_group_name` · 群管理

设置群名

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `group_name` | string | – | `""` |  |

### `set_group_new_member_history_visibility` · 群管理

设置新成员是否可查看历史消息

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `visible` | bool | ✓ |  |  |

### `set_group_portrait` · 群管理

设置群头像

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `file` | string | ✓ |  |  |

### `set_group_reaction` · 扩展

群聊表情回应

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | – |  |  |
| `message_id` | messageId | ✓ |  |  |
| `code` | string | ✓ |  |  |
| `is_set` | bool | – | `true` |  |

### `set_group_remark` · 扩展

设置群备注

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  |  |
| `remark` | string | ✓ |  |  |

### `set_group_robot_add_option` · 扩展

设置群机器人加群选项

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `robot_member_switch` | int | – |  |  |
| `robot_member_examine` | int | – |  |  |

### `set_group_search` · 群管理

设置群被搜索方式（群指纹 / 群号搜索开关）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `no_finger_open` | int | – |  |  |
| `no_code_finger_open` | int | – |  |  |

### `set_group_sign` · 扩展  _(别名: `send_group_sign`)_

群签到

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |

### `set_group_special_title` · 群管理

设置群头衔

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `user_id` | uint | ✓ |  | QQ 号 |
| `special_title` | string | – | `""` |  |

### `set_group_todo` · 扩展

设置群待办

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `message_id` | messageId | ✓ |  |  |

### `set_group_whole_ban` · 群管理

全员禁言开关

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `enable` | bool | – | `true` |  |

### `set_input_status` · 扩展

设置输入状态

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `user_id` | uint | ✓ |  |  |
| `event_type` | int | – | `0` |  |

### `set_msg_emoji_like` · 扩展

设置消息表情回应

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `message_id` | messageId | ✓ |  |  |
| `emoji_id` | string | ✓ |  |  |
| `set` | bool | – | `true` |  |

### `set_online_status` · 扩展

设置在线状态

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `status` | int | ✓ |  |  |
| `ext_status` | int | – | `0` |  |
| `battery_status` | int | – | `100` |  |

### `set_qq_avatar` · 扩展

设置 QQ 头像

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `file` | string | ✓ |  |  |

### `set_qq_profile` · 扩展

设置 QQ 资料

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `nickname` | string | – |  |  |
| `personal_note` | string | – |  |  |
| `sex` | int | – |  | 0 未知，1 男，2 女 |

### `set_qzone_ban` · 空间

拉黑或解除拉黑某人（修改机器人自身 QQ 空间黑名单；enable=true 拉黑，false 解除）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `user_id` | uint | ✓ |  | 目标 QQ 号 |
| `enable` | bool | – | `true` | true 拉黑，false 解除拉黑 |

### `set_qzone_msg_right` · 空间

修改一条已发说说的查看权限（QQ 空间，按 tid）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `tid` | string | ✓ |  | 说说 tid（来自 get_qzone_msg_list / send_qzone_msg） |
| `ugc_right` | int | ✓ |  | 查看权限：1=所有人可见，4=好友可见，16=部分好友可见，64=仅自己可见，128=部分好友不可见 |
| `target_uins` | uint[] | – |  | 权限作用 QQ 号数组；ugc_right=16 时表示可见名单，128 时表示不可见名单 |

**约束:** `ugc_right must be one of 1, 4, 16, 64, 128`；`target_uins is required when ugc_right is 16 or 128`

**返回:** `更新后的权限对象。`

### `set_restart` · 扩展

重启（不支持）

_无参数_

### `set_self_longnick` · 扩展

设置个性签名（longNick/long_nick，严格 string）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `longNick` | string | – |  |  |
| `long_nick` | string | – |  |  |

### `share_group_ex` · 扩展

分享群 Ark 卡片

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  |  |

**返回:** `服务端生成的群推荐 Ark 卡片 JSON 字符串。`

### `share_peer` · 扩展

分享用户/群 Ark 卡片

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `user_id` | uint | – |  |  |
| `group_id` | uint | – |  |  |
| `phone_number` | string | – | `""` |  |

**返回:** `{ arkMsg }：服务端生成的推荐联系人 Ark 卡片 JSON 字符串。`

### `test_download_stream` · 流式接口

测试下载流(推送 10 个数据帧,验证流式传输,不触达 QQ)

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `error` | bool | – | `false` | 是否触发测试错误 |

**返回:** `流式帧:data_chunk*10 → data_complete(error=true 时以 error 帧结束)`

### `trans_group_file` · 扩展

转存群文件

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  |  |
| `file_id` | string | ✓ |  |  |

**返回:** `{ ok: true }`

### `translate_en2zh` · 扩展

英译中

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `words` | string[] | ✓ |  |  |

**返回:** `{ words }：与输入等长的中文译文字符串数组。`

### `unlike_qzone` · 空间

取消对一条说说的点赞（QQ 空间；取消赞端点待真机核实）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `tid` | string | ✓ |  | 说说 tid |
| `target_uin` | uint | – |  | 说说所属 QQ 号，省略则为机器人自己 |
| `abstime` | int | – | `0` | 说说发表时间（unix 秒），传真实值更可靠 |

### `upload_file_stream` · 流式接口

以流式分块方式上传文件到机器人本地(返回可用于发送的本地路径)

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `stream_id` | string | ✓ |  | 流 ID(客户端生成的 UUID,限 [A-Za-z0-9_-]) |
| `chunk_data` | string | – |  | 分块数据(Base64) |
| `chunk_index` | int | – |  | 分块索引(从 0 开始) |
| `total_chunks` | int | – |  | 总分块数(新流必填) |
| `file_size` | int | – |  | 文件总大小(字节) |
| `expected_sha256` | string | – |  | 期望的整文件 SHA256(校验) |
| `is_complete` | bool | – |  | 是否为最后一个分块/触发合并 |
| `filename` | string | – |  | 文件名 |
| `reset` | bool | – |  | 重置并丢弃该流 |
| `verify_only` | bool | – |  | 仅查询当前流状态 |
| `file_retention` | int | – | `300000` | 合并文件保留毫秒(0=不回收) |

**返回:** `流式帧:分块确认 type=stream、完成 type=response(含 file_path/file_name/file_size/sha256)`

### `upload_forward_msg` · 扩展

上传转发消息

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `messages` | message | – |  |  |
| `message` | message | – |  |  |
| `group_id` | uint | – |  |  |

### `upload_foward_msg` · 扩展

上传转发消息（别名拼写）

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `messages` | message | – |  |  |
| `message` | message | – |  |  |
| `group_id` | uint | – |  |  |

### `upload_group_file` · 群文件

上传群文件

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `file` | string | ✓ |  |  |
| `name` | string | – | `""` |  |
| `folder` | string | – | `""` |  |
| `folder_id` | string | – | `""` |  |
| `upload_file` | bool | – | `true` |  |

**返回:** `{ file_id: string }`

### `upload_image_to_qun_album` · 群相册

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `album_id` | string | ✓ |  |  |
| `album_name` | string | ✓ |  |  |
| `file` | string | ✓ |  |  |

### `upload_private_file` · 群文件

上传私聊文件

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `user_id` | uint | ✓ |  |  |
| `file` | string | ✓ |  |  |
| `name` | string | – | `""` |  |
| `upload_file` | bool | – | `true` |  |

**返回:** `{ file_id: string }`

### `upload_video_to_qun_album` · 群相册

上传视频到群相册

| 参数 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `group_id` | uint | ✓ |  | 群号 |
| `album_id` | string | ✓ |  | 相册 id |
| `album_name` | string | ✓ |  | 相册名称 |
| `file` | string | ✓ |  | 视频文件 |

**返回:** `{ id: string }`
