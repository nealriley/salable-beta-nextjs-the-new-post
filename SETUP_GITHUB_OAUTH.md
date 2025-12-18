# GitHub OAuth Setup Instructions

Follow these steps to create GitHub OAuth credentials for The New Post.

---

## Step 1: Open GitHub Developer Settings

Go to: **https://github.com/settings/developers**

(Or: GitHub → Settings → Developer settings → OAuth Apps)

---

## Step 2: Create New OAuth App

Click the **"New OAuth App"** button.

---

## Step 3: Fill in the Form

| Field | Value |
|-------|-------|
| **Application name** | `The New Post (Dev)` |
| **Homepage URL** | `http://localhost:3000` |
| **Application description** | (optional) `Development OAuth app for The New Post` |
| **Authorization callback URL** | `http://localhost:3000/api/auth/callback/github` |

> **Important**: The callback URL must be exactly `http://localhost:3000/api/auth/callback/github`

---

## Step 4: Register Application

Click **"Register application"**

---

## Step 5: Copy Your Credentials

After registration, you'll see your app's settings page.

1. **Client ID** - Copy this value (visible immediately)
2. **Client Secret** - Click "Generate a new client secret" and copy it

> **Warning**: The client secret is only shown once! Copy it immediately.

---

## Step 6: Create .env.local File

Create a file named `.env.local` in the project root with these contents:

```
# NextAuth
NEXTAUTH_SECRET=paste_a_random_string_here
NEXTAUTH_URL=http://localhost:3000

# GitHub OAuth
AUTH_GITHUB_ID=paste_your_client_id_here
AUTH_GITHUB_SECRET=paste_your_client_secret_here

# Salable (copy from .salable-key)
SALABLE_API_KEY=paste_your_salable_key_here
```

### Generate NEXTAUTH_SECRET

Run this command in your terminal to generate a secret:

```bash
openssl rand -base64 32
```

Copy the output and paste it as the value for `NEXTAUTH_SECRET`.

---

## Step 7: Verify

Your `.env.local` should look something like this (with your real values):

```
NEXTAUTH_SECRET=K7x9mP2nQ4vR8tY1wZ3aB6cD0eF5gH2jL4mN7pQ9s=
NEXTAUTH_URL=http://localhost:3000

AUTH_GITHUB_ID=Iv1.abc123def456
AUTH_GITHUB_SECRET=abcdef1234567890abcdef1234567890abcdef12

SALABLE_API_KEY=your_salable_api_key_here
```

---

## Done!

Once you've created `.env.local` with all values filled in, close this file and let me know you're ready to proceed.

I'll verify the setup and we can start building!
