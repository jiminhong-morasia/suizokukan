# suizokukan
Git practice

Gitの基本の流れを練習するレポジトリです。

## 公開URL

| 環境 | URL | 反映されるタイミング |
|---|---|---|
| STG（確認用） | https://suizokukan-git-develop-jimin-practice.vercel.app | `develop` にマージされたとき |
| 本番 | https://suizokukan.vercel.app | `main` にマージされたとき |

## ブランチの役割

| ブランチ | 役割 |
|---|---|
| `main` | 本番。ジミンさんだけが反映します |
| `develop` | STG（確認用）。あかりさんは**このブランチ向けに**PRを出します |
| `feature/○○` | 作業用。`develop` から作ります |

`main` と `develop` には直接pushできません。必ずPRを通します。


## 練習の流れ

1. `develop` から作業ブランチを作る
2. `index.html` を編集し、status・diffで確認してから、add・commit
3. push（初回は上流ブランチの設定が必要）
4. GitHubでPRを作る
   - マージ先（base）は **`develop`**
   - Reviewerにジミンさんを指定
5. PRのVercelコメントから、**プレビューURL**を確認
6. 指摘があれば、同じブランチで修正してpush
7. ジミンさんがマージ → STGに反映。STGのURLで確認
8. `develop` を最新にして、作業ブランチを削除
9. STGでOKであれば、ジミンが本番へ反映


- このレポジトリは**公開**です。会社名・社内の情報・顧客の情報は書かないでください。
- 困ったら、画面を見せてジミンさんに相談してください。慌てて直さなくて大丈夫です。
