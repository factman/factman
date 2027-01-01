# Google Tag Manager and GA4 setup

How to set up container `GTM-MB3JFBJ6` so every site event reaches GA4 property `G-NZ7SLG4X1Q`. The Google tag is already in the container and points at the GA4 property. This guide adds the custom events, the key events (conversions) and the custom dimensions.

There are two ways to do it:

- **Import (about 5 minutes):** [import the generated container](#1-import-the-generated-container), then do steps [3](#3-stop-duplicate-page-views) to [6](#6-publish).
- **By hand:** follow every step from [2](#2-or-build-it-by-hand).

## How the site sends events

- The site pushes each event into the data layer as `{ event: '<name>', ...params }`. The names and parameters come from [`analytics-events.ts`](../../src/app/shared/analytics/analytics-events.ts), which is the single source of truth. GTM does not need any click triggers or CSS selectors, because the site decides what counts as a click on a CTA, the scheduler or a contact link.
- The site also pushes `page_view` on every route change, because it's a single-page app. It sends `page_location`, `page_path` and `page_title`.
- Consent Mode v2 defaults are set before GTM loads, and GA4 is switched off (`ga-disable-G-NZ7SLG4X1Q`) until the visitor accepts analytics. They are denied unless the visitor accepted on an earlier visit, in which case that stored decision is the default. No event is pushed before consent.
- No parameter carries personal data: they are ids, enums and buckets only. The site rejects anything that looks like an email address or phone number.
- Builds:
  - **Production (`www.factman.dev`):** full analytics.
  - **Dev branch deployment:** analytics in debug mode (`debug_mode: true`), so its hits appear in GA4 **DebugView**, and every push is also logged to the browser console as `[analytics] …`.
  - **Pull request previews:** no analytics at all.

## Events

The ★ marks key events (conversions). `KEY_EVENTS` in `analytics-events.ts` is the source.

### Leads and conversions

| Event                      | When                                                                                                          | Parameters                                                                                                  |
| -------------------------- | ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| ★ `service_enquiry`        | A booking channel is chosen on a service page (scheduler, email, WhatsApp, phone)                             | `service_id`, `channel`                                                                                     |
| ★ `scheduler_open`         | The "Schedule a call" dialog opens                                                                            | `service_id` (`general` outside a service page)                                                             |
| `scheduler_close`          | The scheduler dialog closes                                                                                   | `service_id`, `loaded` (whether the calendar had loaded), `open_duration` (`0-9s`, `10-59s`, `1-4m`, `5m+`) |
| `scheduler_external_click` | "Open in a new tab" in the scheduler                                                                          | `service_id`                                                                                                |
| ★ `contact_click`          | An email, phone, WhatsApp, website or social link is clicked (contact section, footer, booking card, socials) | `channel`                                                                                                   |
| `contact_copy`             | A copy button next to a contact detail                                                                        | `channel`                                                                                                   |
| `phone_reveal`             | "Show number" reveals the phone number                                                                        | none                                                                                                        |
| `contact_form_start`       | The first contact-form field gets focus                                                                       | none                                                                                                        |
| ★ `contact_form_submit`    | The contact form composes its email                                                                           | `topic`, `has_service`, `message_length_bucket`                                                             |
| ★ `resume_download`        | A résumé PDF is downloaded                                                                                    | `resume_id`, `source`                                                                                       |
| ★ `project_access_request` | "Request access", "Request a demo" or "Ask about this project"                                                | `project_id`, `mode`                                                                                        |

### Engagement

| Event                   | When                                                   | Parameters                                                                                                                                            |
| ----------------------- | ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cta_click`             | A hero, header, section or banner CTA is clicked       | `cta_id` (from the label, such as `book_a_service`), `location` (`hero`, `header`, `page_hero`, `cta_banner`, `services_section`, `projects_section`) |
| `nav_click`             | A navigation link is clicked                           | `item_id`, `location` (`header`, `mobile_menu`, `footer`)                                                                                             |
| `section_view`          | A home-page section is half visible for the first time | `section_id`                                                                                                                                          |
| `service_view`          | A service page opens                                   | `service_id`                                                                                                                                          |
| `project_open`          | A project page opens                                   | `project_id`, `status`, `visibility`                                                                                                                  |
| `project_link_click`    | A project's live, source or case-study link            | `project_id`, `link_type`                                                                                                                             |
| `blog_click`            | A Medium article is opened                             | `post_id`, `location` (`home`, `blog`)                                                                                                                |
| `resume_preview_open`   | The résumé preview opens                               | `resume_id`, `source`                                                                                                                                 |
| `resume_variant_switch` | Another résumé is picked in the preview                | `resume_id`, `previous_resume_id`                                                                                                                     |
| `resume_open_pdf`       | "Open PDF in new tab" in the preview                   | `resume_id`                                                                                                                                           |
| `filter_used`           | A project, blog or stack filter                        | `scope`, `value`                                                                                                                                      |
| `theme_toggle`          | The theme is switched                                  | `theme`                                                                                                                                               |
| `terminal_command`      | A terminal command runs                                | `command`                                                                                                                                             |
| `consent_update`        | A consent choice is saved                              | `analytics`, `source`                                                                                                                                 |

## 1. Import the generated container

The import file [`gtm-container.json`](gtm-container.json) is generated from the catalogue by `pnpm analytics:gtm`. It contains:

- one **Data Layer Variable** per parameter (`DLV - cta_id`, …),
- one **Custom Event trigger**, `CE - Site events (catalogue)`, which matches every event above plus `page_view` with a regex,
- one **GA4 Event tag**, `GA4 - Site events (catalogue)`. It sends `{{Event}}` as the event name with every parameter, and needs `analytics_storage` consent.

To import it:

1. In GTM, go to **Admin → Import container**.
2. Choose `docs/analytics/gtm-container.json`.
3. Pick the **Default Workspace** (or a new one named "Site events").
4. Choose **Merge**, then **Rename conflicting tags, triggers, and variables**.
5. Confirm the preview shows 1 tag, 1 trigger and 28 variables being added, then press **Confirm**.

Then continue at [step 3](#3-stop-duplicate-page-views).

> Parameters an event doesn't have are left out by GTM (the variable is `undefined`), so the single tag sends exactly each event's own parameters.

## 2. Or build it by hand

1. **Built-in variable:** go to **Variables → Configure** and tick **Event**.
2. **Data Layer Variables:** go to **Variables → New → Data Layer Variable** (version 2). Create one for each of these names, calling each `DLV - <name>`:

   `analytics`, `channel`, `command`, `cta_id`, `has_service`, `item_id`, `link_type`, `loaded`, `location`, `message_length_bucket`, `mode`, `open_duration`, `page_location`, `page_path`, `page_title`, `post_id`, `previous_resume_id`, `project_id`, `resume_id`, `scope`, `section_id`, `service_id`, `source`, `status`, `theme`, `topic`, `value`, `visibility`.

3. **Trigger:** go to **Triggers → New → Custom Event**.
   - Name: `CE - Site events (catalogue)`.
   - Event name: tick **Use regex matching** and paste the regex from `trigger[0]` in `gtm-container.json`. It currently reads `^(blog_click|consent_update|…|theme_toggle)$`.
   - Fires on: **All Custom Events**.
4. **Tag:** go to **Tags → New → Google Analytics → Google Analytics: GA4 Event**.
   - Measurement ID: `G-NZ7SLG4X1Q`.
   - Event name: `{{Event}}`.
   - Event parameters: add one row for each variable in step 2, with parameter `<name>` and value `{{DLV - <name>}}`.
   - **Advanced settings → Consent settings:** choose **Require additional consent for tag to fire** and add `analytics_storage`.
   - Triggering: `CE - Site events (catalogue)`.

## 3. Stop duplicate page views

The site sends its own `page_view` on every route change, so turn off the automatic ones:

1. **Google tag (G-NZ7SLG4X1Q) in GTM:** open the tag and go to **Configuration settings → Configuration parameter**. Add `send_page_view` with the value `false`.
2. **GA4:** go to **Admin → Data streams → Web → Enhanced measurement → ⚙︎**. Under **Page views → Show advanced settings**, untick **Page changes based on browser history events**.
3. Keep the other enhanced measurements: scrolls, outbound clicks, site search, video and file downloads. They are useful and send no personal data.

Check the Google tag's **Consent settings** too: it should be **Not set** or **No additional consent required**. Its built-in consent checks follow Consent Mode, and the site keeps it off until the visitor accepts.

## 4. Key events in GA4

Go to **Admin → Events** (or **Admin → Key events → New key event**) and mark these as key events:

- `service_enquiry`
- `scheduler_open`
- `contact_click`
- `contact_form_submit`
- `resume_download`
- `project_access_request`

An event shows up in **Admin → Events** only after its first hit. You can still create a key event by name before that.

## 5. Custom dimensions in GA4

Parameters appear in reports only once they are registered. Go to **Admin → Custom definitions → Create custom dimension**, choose Scope **Event**, and use the parameter name as the dimension name, for example "CTA id" for `cta_id`. Register these:

- `cta_id`
- `location`
- `item_id`
- `section_id`
- `service_id`
- `channel`
- `project_id`
- `status`
- `visibility`
- `link_type`
- `mode`
- `post_id`
- `resume_id`
- `previous_resume_id`
- `source`
- `topic`
- `has_service`
- `message_length_bucket`
- `scope`
- `value`
- `theme`
- `command`
- `analytics`
- `loaded`
- `open_duration`

That's 25 of the 50 event-scoped dimensions GA4 allows. `page_location`, `page_path` and `page_title` are built in.

## 6. Publish

1. Press **Submit**, name the version "Site events (catalogue)" and press **Publish**.
2. Verify the events:
   1. Open the **dev branch deployment** and accept analytics in the cookie prompt.
   2. Click around: a CTA, "Schedule a call" (open and close it), "Show number", a social icon and a blog post.
   3. Open **GA4 → Admin → DebugView**. Each event should arrive with its parameters within a few seconds.
   4. The browser console logs each push as `[analytics] <event>`.
3. GTM's own Preview mode (Tag Assistant) is blocked by the site's Content Security Policy and Trusted Types. Use DebugView on the dev build instead.

## When the catalogue changes

1. Add or change the event in `analytics-events.ts`, and send it from the component.
2. Run `pnpm analytics:gtm`. The `test:scripts` suite fails while `gtm-container.json` is out of date.
3. Update the matching GTM parts:
   - For a new parameter, add its Data Layer Variable and a row in the tag. Re-importing with **Merge → Overwrite** also does this.
   - For a new event, paste the new regex into the trigger.
4. Register any new parameter as a custom dimension in GA4. Mark the event as a key event if it is a conversion.
5. If what is collected changes, raise `consent.version` in `site.json` so visitors are asked again.
