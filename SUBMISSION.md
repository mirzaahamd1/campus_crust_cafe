# Submission Checklist

## 1. Upload to your own GitHub repository

Create an **empty** repository on your GitHub account. Do not add a README, licence or `.gitignore` on GitHub, because this project already has those files and a local commit history.

Then run these commands from the project folder, replacing the URL with your repository URL:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git branch -M main
git push -u origin main
```

Repository URL for the hard copy: **________________________________________**

After pushing:

- Open the repository page and confirm that `app`, `components`, `screenshots` and the Q1–Q5 commits are visible.
- Attach the repository link to the hard copy.
- Attach a screenshot of the GitHub page showing both the files and the commit history.

## 2. Hard-copy attachments

- [ ] This repository's URL and the GitHub files/commits screenshot.
- [ ] The Q4 comparison table and Q5 answers from `README.md`.
- [ ] `screenshots/Q1-menu-list.png` — cafe name, five items and the array-length count.
- [ ] `screenshots/Q1-empty-list.png` — the temporary empty-array test showing **No items found**.
- [ ] `screenshots/Q2-menu-cards.png` — bordered/padded cards, `Rs.` prices, supplied details and **No details yet**.
- [ ] `screenshots/Q3-order-total.png` — after tapping Chicken Biryani and Vegetable Samosa: **Items: 2**, **Total: Rs. 280**.
- [ ] `screenshots/Q3-clear-order.png` — after pressing Clear Order: **Items: 0**, **Total: Rs. 0**.
- [ ] Your name and roll number on the hard copy.

## 3. Checks completed

- `npx expo-doctor`: **20/20 checks passed**.
- `npx expo export --platform web`: **completed successfully**.
- Playwright interaction checks confirmed the two taps produce `Items: 2` and `Total: Rs. 280`, and Clear Order resets both values.
- The empty-array state was tested and captured. `app/index.js` was then restored to the five-item menu, which is the version in the final source code.