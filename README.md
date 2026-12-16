# Script Verifier — Official Site & Legal Policies

Static GitHub Pages site with clean extensionless routes (`/privacy` and `/terms`) for **Script Verifier** (`Script Verifier#6726`, Discord Application ID `1577621810394964131`), operated by the **Shell Shockers Moderation Network**.

## Directory Structure

```text
├── .nojekyll             # Ensures GitHub Pages serves static HTML/CSS/JS directly
├── index.html            # Main landing page -> /script-verifier/
├── privacy/
│   └── index.html        # Privacy Policy    -> /script-verifier/privacy
├── terms/
│   └── index.html        # Terms of Service  -> /script-verifier/terms
├── README.md             # Deployment & Discord Developer Portal setup guide
└── assets/
    ├── css/
    │   └── style.css     # Responsive dark-slate & amber/emerald stylesheet
    └── js/
        └── main.js       # Mobile navigation, TOC scroll-spy, and URL copy helpers
```

## Deploying to GitHub Pages (`<username>.github.io/script-verifier`)

1. Create a new public GitHub repository named **`script-verifier`**.
2. Upload all files and folders from this archive directly to the root of the `main` branch (preserving the `privacy/`, `terms/`, and `assets/` folders).
3. In your repository on GitHub, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
5. Once published, your clean URLs will be:
   - **Home:** `https://<your-username>.github.io/script-verifier/`
   - **Privacy Policy:** `https://<your-username>.github.io/script-verifier/privacy`
   - **Terms of Service:** `https://<your-username>.github.io/script-verifier/terms`

## Linking in the Discord Developer Portal

1. Open the [Discord Developer Portal](https://discord.com/developers/applications) and select **Script Verifier** (`1577621810394964131`).
2. Go to **General Information** in the left sidebar.
3. Paste `https://<your-username>.github.io/script-verifier/privacy` into **Privacy Policy URL** and `https://<your-username>.github.io/script-verifier/terms` into **Terms of Service URL**, then click **Save Changes**.
