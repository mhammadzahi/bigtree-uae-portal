# GTM and GA4 setup for bigtree.ae lead events

- **Container:** GTM-M57WSFCT
- **GA4:** G-BCP3JD64FX

The site pushes the events below to `window.dataLayer`. This guide makes GTM forward them to GA4 and marks the leads as key events.

## What the site sends

| Event            | When                                                                                                                                                                                                                                                | Parameters                                                                  |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `generate_lead`  | Only after a confirmed submission. **Contact:** the thank-you page with a valid `?ref`, once per ref in the browser, never on a refresh or a direct visit. **Estimator:** the result, only when the lead email was sent. **CAD:** the confirmation. | `form_name`: `contact`, `estimator` or `cad`; `page_language`: `en` or `ar` |
| `whatsapp_click` | A click on any WhatsApp link                                                                                                                                                                                                                        | `link_location`: `header`, `footer` or `content`; `page_language`           |
| `phone_click`    | A click on any `tel:` link                                                                                                                                                                                                                          | same                                                                        |
| `email_click`    | A click on any `mailto:` link                                                                                                                                                                                                                       | same                                                                        |

- Events never carry names, emails, phone numbers, messages, link URLs or the enquiry reference.
- The link events fire on keyboard Enter, normal clicks, ctrl/cmd-click and middle-click (new tab), once per action, without delaying the link.

## 1. Data Layer Variables (GTM)

1. Open tagmanager.google.com and choose the container **GTM-M57WSFCT** → **Workspace**.
2. **Variables** → under **User-Defined Variables**, click **New**.
3. Click **Variable Configuration** → **Data Layer Variable**.
4. **Data Layer Variable Name:** `form_name`. Leave **Data Layer Version** on Version 2. Name the variable `DLV - form_name`. **Save**.
5. Repeat for `link_location` (`DLV - link_location`) and `page_language` (`DLV - page_language`).

## 2. Keep the enquiry reference out of GA4 (required)

The thank-you URL contains `?ref=BT-…`. GA4's automatic page view would send it in `page_location`, and later in `page_referrer`. Strip it:

1. **Variables** → **Built-In Variables** → **Configure** → tick **Page URL** and **Referrer**.
2. **User-Defined Variables** → **New** → **Custom JavaScript**. Name it `JS - Page URL without ref`:

   ```js
   function () {
     try {
       var u = new URL({{Page URL}});
       u.searchParams.delete("ref");
       return u.toString();
     } catch (e) {
       return {{Page URL}};
     }
   }
   ```

3. Create another one the same way, `JS - Referrer without ref`, using `{{Referrer}}` in place of `{{Page URL}}`.
4. **Tags** → open the Google tag for **G-BCP3JD64FX** → **Configuration settings** → **Add parameter**:
   - `page_location` = `{{JS - Page URL without ref}}`
   - `page_referrer` = `{{JS - Referrer without ref}}`
5. **Save**.

## 3. Triggers

1. **Triggers** → **New** → **Trigger Configuration** → **Custom Event**.
2. **Event name:** `generate_lead`. **This trigger fires on:** All Custom Events. Name it `CE - generate_lead`. **Save**.
3. Create one more **Custom Event** trigger:
   - **Event name:** `whatsapp_click|phone_click|email_click`
   - Tick **Use regex matching**
   - Name it `CE - contact clicks`
   - **Save**

## 4. Tags

1. **Tags** → **New** → **Tag Configuration** → **Google Analytics** → **Google Analytics: GA4 Event**.
   - **Measurement ID:** `G-BCP3JD64FX`
   - **Event Name:** `generate_lead`
   - **Event Parameters:**
     - `form_name` = `{{DLV - form_name}}`
     - `page_language` = `{{DLV - page_language}}`
   - **Triggering:** `CE - generate_lead`. Name it `GA4 - generate_lead`. **Save**.
2. **Tags** → **New** → **Google Analytics: GA4 Event**.
   - **Measurement ID:** `G-BCP3JD64FX`
   - **Event Name:** `{{Event}}` (the built-in Event variable: tick it under Built-In Variables if it's missing)
   - **Event Parameters:**
     - `link_location` = `{{DLV - link_location}}`
     - `page_language` = `{{DLV - page_language}}`
   - **Triggering:** `CE - contact clicks`. Name it `GA4 - contact clicks`. **Save**.

## 5. Test in Preview (before publishing)

1. In GTM click **Preview**, enter `https://bigtree.ae/` and click **Connect**. Tag Assistant opens the site in a new tab.
2. On the site:
   - Click the WhatsApp button in the footer, a phone link and an email link.
   - Use **Tab** to reach a phone link and press **Enter**.
   - Ctrl/cmd-click a WhatsApp link.
3. In Tag Assistant, each action should show one `whatsapp_click`, `phone_click` or `email_click` event, with **GA4 - contact clicks** under **Tags Fired**.
   - Open the event → **Data Layer** tab: only `event`, `link_location` and `page_language`.
   - Check the Arabic site too (`/ar/`): `page_language` should be `ar`.
4. Send a real test enquiry through `/contact/`, marked clearly as a test (the team receives it):
   - The thank-you page should show one `generate_lead` with `form_name` = `contact`.
   - Refresh: no second `generate_lead`.
   - Open `https://bigtree.ae/contact/thank-you/` without `?ref`: no event.
5. Optionally test the estimator and the CAD form the same way; they also email the team.
6. Open the Google tag's page view event and check that `page_location` has no `ref=`.
7. In GA4 go to **Admin** → **DebugView**: the events appear within a few seconds, with their parameters.

## 6. Publish

**Submit** → **Version name:** "Lead events: generate_lead and contact clicks" → **Publish**.

## 7. GA4 settings

1. **Key events:** GA4 → **Admin** → **Data display** → **Events**.
   - After the events have arrived (up to 24 hours), switch on **Mark as key event** for `generate_lead`.
   - Optionally do the same for `whatsapp_click` and `phone_click`: many leads start there. Keep `email_click` as a normal event, or mark it too; it's your choice.
2. **Custom dimensions:** **Admin** → **Data display** → **Custom definitions** → **Create custom dimension**.
   - Scope **Event**, one each for `form_name`, `link_location` and `page_language`.
   - Without them, the parameters don't appear in reports.
3. **Avoid double counting:** **Admin** → **Data streams** → the web stream → **Enhanced measurement** → gear icon. Switch off **Form interactions**. Its automatic `form_submit` is unreliable on these forms, and `generate_lead` replaces it.
   - Leave **Outbound clicks** on if you like. WhatsApp clicks will then also appear as a generic `click`, but only `whatsapp_click` is a key event.
4. Don't create a key event from the thank-you page view: `generate_lead` already counts it, once per enquiry.

## 8. Consent

The site has no consent banner yet, so these tags fire for every visitor, as the existing Google tag already does. See the report (`seo/audit-2027-01/report.md`, section 10) for what a consent setup would need.
