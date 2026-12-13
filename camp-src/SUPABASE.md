# 学習版（Supabase）の設定メモ

学習版のURL：https://tsurusyuya1221.github.io/test1/works/camp-live/

公開版（`/works/camp/`）は、今までどおりブラウザの中だけで動きます。学習版だけが Supabase につながります。

## 仕組み

| 機能 | 使っている Supabase の機能 |
| --- | --- |
| 会員登録 | `auth.signUp`。会員は Supabase の `auth.users` に保存される |
| 確認コード | 「Confirm signup」メールの `{{ .Token }}` を `auth.verifyOtp`（type: `email`）で確認 |
| ログイン・ログアウト | `auth.signInWithPassword` / `auth.signOut` |
| パスワード再設定 | `auth.resetPasswordForEmail`。「Reset password」メールの `{{ .Token }}` を `verifyOtp`（type: `recovery`）で確認 |
| 会員情報の変更 | `auth.updateUser({ data })`。名前などは `user_metadata` に入っている |
| 退会 | 下の SQL で作る `delete_user` 関数を呼ぶ |

コードは次のファイルにあります。
- `src/lib/mode.js`：接続先、どちらの版を作るかの切り替え
- `src/scripts/auth-live.js`：Supabase とのやり取り
- `src/scripts/store.js`：画面から呼ぶ窓口

## Supabase の管理画面で設定すること

### 1. メールの文面を「リンク」から「確認コード」に変える

Authentication → Emails（Email Templates）を開きます。

**Confirm signup** の Subject：

```
【瑠璃ヶ森キャンプフィールド・学習版】確認コード
```

**Confirm signup** の Body：

```html
<h2>メールアドレスの確認</h2>
<p>会員登録ありがとうございます。下の確認コードを登録画面に入力してください。</p>
<p style="font-size:28px;font-weight:bold;letter-spacing:4px">{{ .Token }}</p>
<p>このメールに心当たりがない場合は、破棄してください。</p>
```

**Reset password** の Subject：

```
【瑠璃ヶ森キャンプフィールド・学習版】パスワード再設定の確認コード
```

**Reset password** の Body：

```html
<h2>パスワードの再設定</h2>
<p>下の確認コードを、パスワード再設定の画面に入力してください。</p>
<p style="font-size:28px;font-weight:bold;letter-spacing:4px">{{ .Token }}</p>
<p>このメールに心当たりがない場合は、破棄してください。パスワードは変更されません。</p>
```

### 2. サイトのURLを登録する

Authentication → URL Configuration の **Site URL** に、学習版のURLを入れます。

```
https://tsurusyuya1221.github.io/test1/works/camp-live/
```

### 3. 退会用の関数を作る（SQL Editor に貼って Run）

```sql
-- ログイン中の本人だけを削除できる関数
create or replace function public.delete_user()
returns void
language sql
security definer
set search_path = ''
as $$
  delete from auth.users where id = auth.uid();
$$;

revoke all on function public.delete_user() from public, anon;
grant execute on function public.delete_user() to authenticated;
```

## 知っておくこと

- Supabase 標準のメール送信は、**プロジェクトのメンバー（自分）のメールアドレスにしか届きません**。他の人にも届けたいときは、メール送信サービス（Resend など）を「Custom SMTP」に設定します。
- 標準のメール送信は、1時間に数通までです。
- 無料プランのプロジェクトは、1週間ほど使わないと一時停止します。管理画面から再開できます。
