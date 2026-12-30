# Setting up the club

You need the Google account that will own the Sheet. It takes about ten minutes.

## 1. The Sheet and the script

1. Make a new Google Sheet. Call it "War and Peace 2027".
2. In the Sheet, choose **Extensions > Apps Script**. Delete what's there and paste in all of `Code.gs`. Save.
3. Go back to the Sheet and reload it. A **Book club** menu appears after a few seconds.
4. Choose **Book club > 1. Set up this Sheet**. Google asks for permission the first time. It will say the app isn't verified, because you wrote it yourself: choose **Advanced**, then **Go to (project name)**, then **Allow**. Run the menu item again if nothing happened.
5. On the **Settings** tab, check the page address and type your first name.

## 2. Turn it on

1. Back in Apps Script, choose **Deploy > New deployment**. Pick the type **Web app**.
2. Set **Execute as** to **Me**, and **Who has access** to **Anyone**. Deploy.
3. Open the web app address it gives you. It should say **Connected**. Close the tab.

"Anyone" means anyone can knock. Without a personal link the script answers nothing.

## 3. The people

1. On the **People** tab, type each person's name, email and groups, separated by commas. Include yourself.
2. Choose **Book club > 2. Make personal links**.
3. Choose **3. Send me a test invitation**, and open the link in it on your phone.
4. When it looks right, choose **4. Send invitations**.

A personal link is that person's key. Send it only to them.

## Later

- **Adding someone:** add a row, make links, send invitations. Only people who haven't had one get one.
- **Someone lost their link:** copy it from the People tab.
- **Someone's link got out:** clear the `key` cell in their row (unhide columns G to K), make links, and send them the new one.
- **Changed `Code.gs`:** paste the new version, save, then **Deploy > Manage deployments > Edit > New version**. Don't make a new deployment, or everyone's link changes.
- **Is it all working?** Choose **Book club > Check everything**.
