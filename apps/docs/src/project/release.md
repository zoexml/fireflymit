---
title: 发布
---

# 发布

仓库使用 [Changesets](https://github.com/changesets/changesets) 管理版本，通过 `.github/workflows/publish.yml` 发布到 npm，并使用 **OIDC trusted publishing**（无长效 token）与 **provenance** 签名。

## 日常发布流程

1. 在改动分支添加 changeset：

   ```bash
   pnpm changeset:add
   ```

   选择要发布的包与 semver 级别（minor / patch 等），写中文变更描述。

2. 合并到 `main`。
3. `📦 Publish Packages` 工作流自动创建 `chore: version packages` PR（由 changesets/action 生成）。
4. 合并该版本 PR，工作流再次运行并执行 `changeset publish`，通过 trusted publishing 发布。
   包通过 npm registry 分发，**不创建 GitHub Releases，也不打 git tag**
   （`createGithubReleases: false`，`changeset publish --no-git-tag`）。

发布完成后验证：

```bash
npm view @fireflymit/<package> version dist-tags
```

## 仓库前提（一次性设置）

GitHub 仓库 → **Settings → Actions → General → Workflow permissions**，勾选：

> ☑️ Allow GitHub Actions to create and approve pull requests

否则 changesets 无法创建版本 PR，工作流会失败并提示 _GitHub Actions is not permitted to create or approve pull requests_。

## 新包首发（只能手动一次）

npm 的 trusted publisher 是**按包配置**的，且只能在包已存在后设置。因此**全新包无法由 CI 首发**，必须手动发布第一个版本：

```bash
npm login
git pull --ff-only          # 确保 package.json 的版本就是要发布的版本
cd packages/<package-dir>
npm publish --access public
```

> Scoped 包（`@fireflymit/...`）不加 `--access public` 默认发布为私有，外部用户和 CI 都读不到。

发布成功后，在 npm 包页配置 trusted publisher：

1. 打开 `https://www.npmjs.com/package/<package>/access`
2. **Trusted Publisher** → **Add Trusted Publisher connection for GitHub Actions**
3. 填写：

   | 字段                 | 值                                                |
   | -------------------- | ------------------------------------------------- |
   | Organization or user | `zoexml`                                          |
   | Repository           | `fireflymit`                                      |
   | Workflow filename    | `publish.yml`                                     |
   | Environment name     | 留空                                              |
   | Allow npm publish    | 勾选（否则 CI 只能 staged publish，需要人工批准） |

4. 保存后状态为 **Pending validation**；用该配置成功发布一次后变为 **Valid**。

之后该包的后续版本全部由 CI 自动发布。

## Provenance 的硬性要求

CI 发布带 provenance 签名，npm 会校验包元数据与 GitHub 来源一致：

- `package.json` 必须声明与仓库一致的 `repository.url`：

  ```json
  {
    "repository": {
      "type": "git",
      "url": "git+https://github.com/zoexml/fireflymit.git",
      "directory": "packages/<package-dir>"
    }
  }
  ```

- 缺失或地址不一致会报 `E422 ... Error verifying sigstore provenance bundle`
- monorepo 子包建议同时填写 `directory`

另外，**发布路径上不要依赖构建产物**：配置类包直接发布 ESM 源文件（参考 `@fireflymit/eslint-config`；`@fireflymit/commitlint-config` 当前为 private，不发布）。版本 PR 的提交会触发 pre-commit / commit-msg 钩子，若钩子引用的包需要先构建，CI 会失败。

## 常见错误对照

| 现象                                                    | 原因                            | 处理                                                          |
| ------------------------------------------------------- | ------------------------------- | ------------------------------------------------------------- |
| `PUT ... 404 Not Found`（新包）                         | trusted publishing 无法创建新包 | 先手动首发，再配置 trusted publisher                          |
| 匿名 `GET ... 404`                                      | 包被发布为 private              | `npm access set status=public <pkg>`                          |
| `E422 repository.url is ""`                             | 缺少 `repository` 字段          | 补 `repository.url`（及 `directory`）                         |
| `EOTP`                                                  | 2FA 交互认证                    | 浏览器完成验证，或使用 `--otp=<code>`                         |
| `Actions ... not permitted to create ... pull requests` | 仓库未开启 PR 权限              | 勾选 Allow GitHub Actions to create and approve pull requests |

## 验证是否发布成功

```bash
# 版本与 dist-tag
npm view @fireflymit/<package> version dist-tags

# 公开状态（匿名请求，200 表示公开）
curl -s -o /dev/null -w "%{http_code}\n" "https://registry.npmjs.org/@fireflymit%2f<package>"
```

工作流日志中应出现：

- `using npm trusted publishing`
- `Signed provenance statement with source and build information from GitHub Actions`
