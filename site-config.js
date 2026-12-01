/* Umster site settings
   --------------------
   This is the one place to change the mailing list and the social links.
   Every page loads this file, then site.js applies it.

   MAILING LIST
   The site is static and has no server of its own. The signup form posts
   straight to a newsletter provider. Nothing is sent until newsletterEndpoint
   below is a real https address.

   Set up Buttondown (a newsletter host; the free tier is enough):
   1. Create the newsletter at https://buttondown.com
   2. Choose a username. The public page will be https://buttondown.com/USERNAME
   3. In Settings, turn on double opt-in so people confirm by email.
   4. Paste this URL as newsletterEndpoint, with your username filled in:
        https://buttondown.com/api/emails/embed-subscribe/USERNAME
   5. Leave the form's email field named "email" and keep the hidden embed
      field. Buttondown ignores the signup if the field is renamed.
   6. Before you announce the form, add a line to the privacy policy. The
      policy does not currently say the website collects email addresses.

   After that, submitting the form leaves this site and shows Buttondown's
   own confirmation page. That is intentional: their docs say not to send
   the signup with fetch(), because some people have to pass a CAPTCHA or
   fix an error on Buttondown's page.

   Until newsletterEndpoint is a real https URL, the form does not submit
   anywhere. Visitors are told to email the press contact instead.

   Another provider can use the same slot if it accepts a normal form POST
   with a field named "email". Paste its form-action URL here.

   SOCIAL LINKS
   The handles below are @umstergames. Change a URL here and the links on
   every page follow. The same addresses are also written in the HTML so
   they still work if this file fails to load; this file wins when it loads.
*/
var UMSTER_SITE = {
  appStoreUrl: "https://apps.apple.com/us/app/umster/id6839388282",
  appStoreId: "6839388282",

  // Paste the provider form-action URL here. Empty means "not connected".
  newsletterEndpoint: "",

  // Press mail. This is the support address already published on the site.
  // Change it here if you open a separate press inbox.
  pressEmail: "support@umstergames.com",

  social: {
    x: "https://x.com/umstergames",
    tiktok: "https://www.tiktok.com/@umstergames",
    instagram: "https://www.instagram.com/umstergames",
    youtube: "https://www.youtube.com/@umstergames"
  }
};
